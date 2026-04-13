const express = require("express") // Importa Express, el framework para crear el servidor HTTP
const Stripe = require("stripe") // Importa Stripe, la librería para gestionar pagos
const cors = require("cors") // Importa CORS, middleware que permite peticiones desde otros orígenes

// Crea una instancia de la aplicación Express
const app = express()

// Habilita CORS para permitir la comunicación entre el cliente y el servidor desde cualquier origen
app.use(cors())

// Permite al servidor interpretar datos en formato JSON en las peticiones HTTP
app.use(express.json())

// Inicializa el cliente de Stripe con la clave secreta almacenada en las variables de entorno
const stripe = Stripe(process.env.STRIPE_SECRET_KEY)

// Endpoint que crea un PaymentIntent en Stripe
app.post("/create-payment-intent", async (req, res) => {
    try {
	// Se extrae el importe enviado desde la aplicación cliente, debe estar en céntimos
        const { amount } = req.body

	// Se crea una intención de pago en Stripe con los datos recibidos
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: "eur",
            automatic_payment_methods: { enabled: true }
        })

	// Se devuelve al cliente el clientSecret, necesario para confirmar el pago desde el frontend
        res.json({
            clientSecret: paymentIntent.client_secret
        })

    } catch (e) {
        res.status(500).json({ error: e.message })
    }
})


// El puerto se obtiene de las variables de entorno (asignado por el hosting) o se usa 3000 por defecto en local
const PORT = process.env.PORT || 3000

// Se inicia el servidor. "0.0.0.0" permite que sea accesible desde fuera del entorno local
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor corriendo en puerto ${PORT}`)
})