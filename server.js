const express = require("express")
const Stripe = require("stripe")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// Clave desde Render env
const stripe = Stripe(process.env.STRIPE_SECRET_KEY)

app.post("/create-payment-intent", async (req, res) => {
    try {
        const { amount } = req.body

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: "eur",
            automatic_payment_methods: { enabled: true }
        })

        res.json({
            clientSecret: paymentIntent.client_secret
        })

    } catch (e) {
        res.status(500).json({ error: e.message })
    }
})

// opcional pero recomendable para Render
const PORT = process.env.PORT || 3000
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor corriendo en puerto ${PORT}`)
})