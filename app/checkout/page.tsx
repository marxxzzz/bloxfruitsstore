"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Lock, ShieldCheck, CreditCard, Gift, Zap, Check, Copy, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const LOGO_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%282%29-8201tEMp3fRnGQWT2eYtqjxV0cS8jw.png"

// Upsell products
const upsellProducts = [
  {
    id: "notificador",
    name: "Notificador de Frutas",
    description: "Receba alertas quando frutas raras aparecerem no servidor. Nunca perca uma fruta mitica!",
    price: 12.90,
    badge: "Apenas 11 unidades",
    badgeColor: "text-yellow-500",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-P0ZAT95SEHhyWTigRa5kvbaHSxNOQw.png",
  },
  {
    id: "darkblade",
    name: "Dark Blade",
    description: "A espada lendaria mais poderosa do jogo. Cause dano massivo e domine suas batalhas!",
    price: 8.90,
    badge: "Entrega Imediata",
    badgeColor: "text-teal-500",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zHd7fqlJjPrXNqrXTIGDx0ic83AuG0.png",
  },
]

type PaymentState = "form" | "loading" | "pix" | "paid" | "error"

export default function CheckoutPage() {
  const [product, setProduct] = useState<{ name: string; price: number; image: string; delivery: string } | null>(null)
  const [nick, setNick] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [selectedUpsells, setSelectedUpsells] = useState<string[]>([])
  
  // PIX states
  const [paymentState, setPaymentState] = useState<PaymentState>("form")
  const [pixCode, setPixCode] = useState("")
  const [qrcodeBase64, setQrcodeBase64] = useState("")
  const [externalId, setExternalId] = useState("")
  const [copied, setCopied] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const productName = params.get("product") || "Produto"
    const productPrice = parseFloat(params.get("price") || "0")
    const productImage = params.get("image") || ""
    const delivery = params.get("delivery") || "inventario"
    
    setProduct({
      name: productName,
      price: productPrice,
      image: decodeURIComponent(productImage),
      delivery,
    })
  }, [])

  const toggleUpsell = (id: string) => {
    if (paymentState !== "form") return
    setSelectedUpsells(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const calculateTotal = () => {
    if (!product) return 0
    let total = product.price
    selectedUpsells.forEach(id => {
      const upsell = upsellProducts.find(u => u.id === id)
      if (upsell) total += upsell.price
    })
    return total
  }

  // Check payment status
  const checkPaymentStatus = useCallback(async () => {
    if (!externalId || paymentState !== "pix") return

    try {
      const response = await fetch(`/api/pix/status/${externalId}`)
      const data = await response.json()

      if (data.success && data.status === "paid") {
        setPaymentState("paid")
      }
    } catch (error) {
      console.error("Erro ao verificar status:", error)
    }
  }, [externalId, paymentState])

  // Poll for payment status every 5 seconds
  useEffect(() => {
    if (paymentState !== "pix") return

    const interval = setInterval(checkPaymentStatus, 5000)
    return () => clearInterval(interval)
  }, [paymentState, checkPaymentStatus])

  const handlePayment = async () => {
    if (!nick || !whatsapp || !acceptTerms || !product) {
      alert("Preencha todos os campos e aceite os termos")
      return
    }

    setPaymentState("loading")
    setErrorMessage("")

    try {
      const upsellNames = selectedUpsells.map(id => {
        const u = upsellProducts.find(up => up.id === id)
        return u?.name
      }).filter(Boolean)

      const response = await fetch("/api/pix/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: product.name,
          amount: calculateTotal(),
          nick,
          whatsapp: whatsapp.replace(/\D/g, ""),
          delivery: product.delivery,
          upsells: upsellNames,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Erro ao criar pagamento")
      }

      setPixCode(data.pixCode)
      setQrcodeBase64(data.qrcodeBase64)
      setExternalId(data.externalId)
      setPaymentState("pix")

    } catch (error) {
      console.error("Erro:", error)
      setErrorMessage(error instanceof Error ? error.message : "Erro ao processar pagamento")
      setPaymentState("error")
    }
  }

  const copyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(pixCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Erro ao copiar:", error)
    }
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top banner */}
      <div className="overflow-hidden whitespace-nowrap bg-[#1a0e0e] border-b border-border">
        <div className="animate-marquee inline-block py-2 text-sm">
          <span className="mx-8 text-teal-500">Entrega Imediata | Compre com seguranca</span>
          <span className="mx-8 text-yellow-500">CUPOM: BEMVINDO | Star Fruits - A melhor loja de Blox Fruits</span>
          <span className="mx-8 text-teal-500">Entrega Imediata | Compre com seguranca</span>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src={LOGO_URL} alt="Star Fruits" width={40} height={40} className="h-10 w-10 object-contain" />
            <span className="text-lg font-bold">
              <span className="text-foreground">Star</span>{" "}
              <span className="text-primary">Fruits</span>
            </span>
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Inicio</Link>
          <span className="mx-2">{">"}</span>
          <span className="text-foreground">Checkout</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Checkout</h1>
                <p className="text-sm text-muted-foreground">Complete seus dados para finalizar a compra</p>
              </div>
            </div>

            {/* PIX Payment Screen */}
            {paymentState === "pix" && (
              <div className="rounded-xl border border-border bg-card p-6 text-center">
                <div className="mb-4 flex items-center justify-center gap-2">
                  <Image src="/icon-pix.svg" alt="Pix" width={32} height={32} />
                  <h2 className="text-xl font-bold text-foreground">Pague com PIX</h2>
                </div>
                
                <p className="mb-6 text-muted-foreground">
                  Escaneie o QR Code ou copie o codigo PIX para pagar
                </p>

                {/* QR Code */}
                {qrcodeBase64 && (
                  <div className="mx-auto mb-6 inline-block rounded-xl bg-white p-4">
                    <Image
                      src={`data:image/png;base64,${qrcodeBase64}`}
                      alt="QR Code PIX"
                      width={200}
                      height={200}
                      className="h-48 w-48"
                    />
                  </div>
                )}

                {/* PIX Code */}
                <div className="mb-6">
                  <p className="mb-2 text-sm text-muted-foreground">Codigo PIX Copia e Cola:</p>
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-background p-3">
                    <input
                      type="text"
                      value={pixCode}
                      readOnly
                      className="flex-1 bg-transparent text-sm text-foreground outline-none truncate"
                    />
                    <Button
                      onClick={copyPixCode}
                      variant="outline"
                      size="sm"
                      className="shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="mr-1 h-4 w-4 text-green-500" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="mr-1 h-4 w-4" />
                          Copiar
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Timer/Status */}
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Aguardando pagamento...
                </div>

                <p className="mt-4 text-xs text-muted-foreground">
                  O pagamento e confirmado automaticamente em segundos
                </p>
              </div>
            )}

            {/* Payment Confirmed Screen */}
            {paymentState === "paid" && (
              <div className="rounded-xl border border-green-500/50 bg-green-500/10 p-8 text-center">
                <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-500" />
                <h2 className="mb-2 text-2xl font-bold text-green-500">Pagamento Confirmado!</h2>
                <p className="mb-4 text-muted-foreground">
                  Seu pedido foi processado com sucesso. Voce recebera os dados no WhatsApp informado.
                </p>
                <div className="rounded-lg bg-background/50 p-4">
                  <p className="text-sm text-muted-foreground">Nick Roblox:</p>
                  <p className="font-semibold text-foreground">{nick}</p>
                </div>
                <Link href="/">
                  <Button className="mt-6 bg-primary hover:bg-primary/90">
                    Voltar para a loja
                  </Button>
                </Link>
              </div>
            )}

            {/* Error Screen */}
            {paymentState === "error" && (
              <div className="rounded-xl border border-red-500/50 bg-red-500/10 p-6 text-center">
                <h2 className="mb-2 text-xl font-bold text-red-500">Erro no Pagamento</h2>
                <p className="mb-4 text-muted-foreground">{errorMessage}</p>
                <Button onClick={() => setPaymentState("form")} variant="outline">
                  Tentar novamente
                </Button>
              </div>
            )}

            {/* Loading Screen */}
            {paymentState === "loading" && (
              <div className="rounded-xl border border-border bg-card p-8 text-center">
                <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-primary" />
                <h2 className="text-xl font-bold text-foreground">Gerando PIX...</h2>
                <p className="text-muted-foreground">Aguarde um momento</p>
              </div>
            )}

            {/* Form - only show when in form state */}
            {paymentState === "form" && (
              <>
                {/* Payment method */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <h2 className="mb-4 text-lg font-semibold text-foreground">Forma de pagamento</h2>
                  <div className="flex items-center justify-between rounded-lg border-2 border-primary bg-primary/10 p-4">
                    <div className="flex items-center gap-3">
                      <Image src="/icon-pix.svg" alt="Pix" width={32} height={32} className="h-8 w-8" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">Pix</span>
                          <span className="flex items-center gap-1 text-xs text-teal-500">
                            <Zap className="h-3 w-3" />
                            Instantaneo
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">Aprovacao imediata</span>
                      </div>
                    </div>
                    <div className="h-5 w-5 rounded-full border-2 border-primary bg-primary flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white" />
                    </div>
                  </div>
                </div>

                {/* Upsells */}
                <div className="space-y-4">
                  {upsellProducts.map((upsell) => (
                    <div
                      key={upsell.id}
                      onClick={() => toggleUpsell(upsell.id)}
                      className={`relative cursor-pointer rounded-xl border ${
                        selectedUpsells.includes(upsell.id) 
                          ? "border-primary bg-primary/10" 
                          : "border-border bg-card"
                      } p-4 transition-all hover:border-primary/50`}
                    >
                      {selectedUpsells.includes(upsell.id) && (
                        <div className="absolute -right-1 -top-1 rotate-12 bg-primary px-2 py-0.5 text-xs font-bold text-white rounded">
                          ATIVADO
                        </div>
                      )}
                      
                      <div className="flex items-start gap-4">
                        <div className={`flex h-5 w-5 items-center justify-center rounded border ${
                          selectedUpsells.includes(upsell.id) 
                            ? "border-primary bg-primary" 
                            : "border-muted-foreground"
                        }`}>
                          {selectedUpsells.includes(upsell.id) && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>
                        <Image
                          src={upsell.image}
                          alt={upsell.name}
                          width={48}
                          height={48}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Adicionar oferta especial!</span>
                          </div>
                          <h3 className="font-semibold text-foreground">{upsell.name}</h3>
                          <p className="text-sm text-muted-foreground">{upsell.description}</p>
                          <div className="mt-2 flex items-center gap-3">
                            <span className={`flex items-center gap-1 text-xs ${upsell.badgeColor}`}>
                              <Zap className="h-3 w-3" />
                              {upsell.badge}
                            </span>
                            <span className="text-sm font-semibold text-teal-500">+ R$ {upsell.price.toFixed(2).replace(".", ",")}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* User data form */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                      <Gift className="h-4 w-4 text-primary" />
                    </div>
                    <h2 className="text-lg font-semibold text-foreground">Seus dados</h2>
                  </div>

                  <div className="space-y-6">
                    {/* Nick do Roblox */}
                    <div>
                      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                        <Gift className="h-4 w-4" />
                        NICK DO ROBLOX <span className="text-primary">*</span>
                      </label>
                      <p className="mb-2 text-xs text-teal-500">
                        <Zap className="inline h-3 w-3 mr-1" />
                        O produto e enviado direto para seu inventario em ate 5 minutos
                      </p>
                      <input
                        type="text"
                        placeholder="Digite seu nick do Roblox"
                        value={nick}
                        onChange={(e) => setNick(e.target.value)}
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    {/* WhatsApp */}
                    <div>
                      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                        WHATSAPP <span className="text-primary">*</span>
                      </label>
                      <p className="mb-2 text-xs text-teal-500">
                        <Zap className="inline h-3 w-3 mr-1" />
                        Voce recebera os dados da conta por WhatsApp
                      </p>
                      <input
                        type="tel"
                        placeholder="(00) 00000-0000"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    {/* Terms */}
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="terms"
                        checked={acceptTerms}
                        onChange={(e) => setAcceptTerms(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-border bg-background text-primary focus:ring-primary"
                      />
                      <label htmlFor="terms" className="text-sm text-muted-foreground">
                        Aceito os <Link href="/termos" className="text-primary hover:underline">termos e condicoes</Link>. Os dados da conta serao enviados no WhatsApp informado apos a confirmacao do pagamento.
                      </label>
                    </div>

                    {/* Pay button */}
                    <Button
                      onClick={handlePayment}
                      disabled={!nick || !whatsapp || !acceptTerms}
                      className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg font-semibold disabled:opacity-50"
                    >
                      <Lock className="mr-2 h-5 w-5" />
                      Pagar R$ {calculateTotal().toFixed(2).replace(".", ",")}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      <Lock className="inline h-3 w-3 mr-1" />
                      Pagamento 100% seguro e criptografado
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right column - Order summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 rounded-xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Resumo do pedido</h2>
                <span className="flex items-center gap-1 text-xs text-teal-500">
                  <ShieldCheck className="h-4 w-4" />
                  Seguro
                </span>
              </div>

              {/* Product */}
              <div className="mb-6 flex items-center gap-4">
                {product.image && (
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">Conta Blox Fruits</p>
                </div>
                <span className="shrink-0 font-semibold text-foreground">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </span>
              </div>

              {/* Upsells in summary */}
              {selectedUpsells.map(id => {
                const upsell = upsellProducts.find(u => u.id === id)
                if (!upsell) return null
                return (
                  <div key={id} className="mb-4 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{upsell.name}</span>
                    <span className="text-foreground">R$ {upsell.price.toFixed(2).replace(".", ",")}</span>
                  </div>
                )
              })}

              <div className="border-t border-border pt-4">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">R$ {calculateTotal().toFixed(2).replace(".", ",")}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-xl font-bold text-primary">R$ {calculateTotal().toFixed(2).replace(".", ",")}</span>
                </div>
              </div>

              {/* Trust badges */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-6">
                <div className="flex flex-col items-center text-center">
                  <Lock className="mb-1 h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Dados Criptografados</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <ShieldCheck className="mb-1 h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Compra Segura</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <CreditCard className="mb-1 h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Pagamento Protegido</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-6">
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">© 2026 STAR FRUITS</p>
          <div className="flex items-center gap-2">
            <Image src="/icon-pix.svg" alt="Pix" width={24} height={24} className="h-6 w-6" />
            <span className="text-sm text-muted-foreground">PIX</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
