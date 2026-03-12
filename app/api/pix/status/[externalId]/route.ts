import { NextRequest, NextResponse } from "next/server"

const BUCKPAY_API_URL = process.env.BUCKPAY_API_URL!
const BUCKPAY_TOKEN = process.env.BUCKPAY_TOKEN!
const BUCKPAY_USER_AGENT = process.env.BUCKPAY_USER_AGENT ?? "Buckpay API"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ externalId: string }> }
) {
  try {
    const { externalId } = await params

    if (!externalId) {
      return NextResponse.json(
        { error: "external_id e obrigatorio" },
        { status: 400 }
      )
    }

    const response = await fetch(
      `${BUCKPAY_API_URL}/v1/transactions/external_id/${externalId}`,
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${BUCKPAY_TOKEN}`,
          "User-Agent": BUCKPAY_USER_AGENT,
        },
      }
    )

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "Erro ao consultar transacao" },
        { status: response.status }
      )
    }

    return NextResponse.json({
      success: true,
      transactionId: data.data.id,
      status: data.data.status,
      paymentMethod: data.data.payment_method,
      totalAmount: data.data.total_amount,
      netAmount: data.data.net_amount,
      createdAt: data.data.created_at,
    })
  } catch (error) {
    console.error("Erro ao verificar status:", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}
