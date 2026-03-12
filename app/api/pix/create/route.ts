import { NextRequest, NextResponse } from "next/server"

const BUCKPAY_API_URL = process.env.BUCKPAY_API_URL!
const BUCKPAY_TOKEN = process.env.BUCKPAY_TOKEN!
const BUCKPAY_USER_AGENT = process.env.BUCKPAY_USER_AGENT ?? "Buckpay API"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productName, amount, nick, whatsapp, delivery, upsells } = body

    // Validacoes
    if (!productName || !amount || !nick || !whatsapp) {
      return NextResponse.json(
        { error: "Campos obrigatorios faltando" },
        { status: 400 }
      )
    }

    // Valor minimo de R$ 6,00 (600 centavos)
    const amountInCents = Math.round(amount * 100)
    if (amountInCents < 600) {
      return NextResponse.json(
        { error: "Valor minimo e R$ 6,00" },
        { status: 400 }
      )
    }

    // Gera um external_id unico
    const externalId = `starfruits-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

    // Formata o telefone: deve ter 55 + DDD + numero (12-13 caracteres)
    let phoneFormatted = whatsapp.replace(/\D/g, "")
    if (!phoneFormatted.startsWith("55")) {
      phoneFormatted = "55" + phoneFormatted
    }

    // Monta o body da requisicao
    const buckpayBody = {
      external_id: externalId,
      payment_method: "pix",
      amount: amountInCents,
      buyer: {
        name: "Joao Luiz",
        email: "email@email.com",
        document: "21699818703",
        phone: phoneFormatted,
      },
      product: {
        id: productName.toLowerCase().replace(/\s/g, "-"),
        name: productName,
      },
      offer: {
        id: "oferta-padrao",
        name: `${productName} - ${delivery || "inventario"}`,
        quantity: 1,
      },
    }

    console.log("[v0] BuckPay request body:", JSON.stringify(buckpayBody, null, 2))

    // Faz a requisicao para BuckPay
    const response = await fetch(`${BUCKPAY_API_URL}/v1/transactions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${BUCKPAY_TOKEN}`,
        "User-Agent": BUCKPAY_USER_AGENT,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buckpayBody),
    })

    const data = await response.json()
    console.log("[v0] BuckPay response:", JSON.stringify(data, null, 2))

    if (!response.ok) {
      console.error("[v0] Erro BuckPay:", data)
      return NextResponse.json(
        { error: data.error?.message || "Erro ao criar transacao", detail: data.error?.detail },
        { status: response.status }
      )
    }

    // Retorna os dados do PIX
    return NextResponse.json({
      success: true,
      transactionId: data.data.id,
      externalId: externalId,
      status: data.data.status,
      pixCode: data.data.pix?.code,
      qrcodeBase64: data.data.pix?.qrcode_base64,
      totalAmount: data.data.total_amount,
      createdAt: data.data.created_at,
    })
  } catch (error) {
    console.error("Erro interno:", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}
