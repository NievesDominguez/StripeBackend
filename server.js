const express = require("express") // El framework Express se usa para crear el servidor HTTP
const Stripe = require("stripe")
const cors = require("cors") // CORS permite peticiones desde otros dominios, como Android

// Crea una instancia de la aplicación Express
const app = express()

// Habilita CORS para permitir comunicación entre cliente (Android) y servidor
app.use(cors())

// Permite al servidor interpretar datos en formato JSON en las peticiones HTTP
app.use(express.json())

// Lee la clave desde Render env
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

	// Se devuelve al cliente el clientSecret
        res.json({
            clientSecret: paymentIntent.client_secret
        })

    } catch (e) {
        res.status(500).json({ error: e.message })
    }
})


// Render asigna dinámicamente el puerto, pero en local se utiliza el puerto 3000 como valor por defecto
const PORT = process.env.PORT || 3000

// Se inicia el servidor. "0.0.0.0" permite que sea accesible desde fuera del entorno local
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor corriendo en puerto ${PORT}`)
})