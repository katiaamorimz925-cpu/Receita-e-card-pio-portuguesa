"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Star, Wine, Award, MapPin, Grape, ThumbsUp, TrendingUp, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface PortugueseWine {
  id: number
  name: string
  description: string
  price: number
  region: string
  image: string
  rating: number
  year: number
  grapeVariety: string[]
  alcoholContent: string
  recommended?: boolean
  trending?: boolean
  tastingNotes: string[]
  foodPairing: string[]
  winemaker: string
  awards?: string[]
  servingTemp: string
  agingPotential: string
}

const portugueseWines: PortugueseWine[] = [
  {
    id: 1,
    name: "Quinta do Crasto Reserva Tinto",
    description: "Vinho tinto encorpado do Douro com taninos elegantes e complexidade aromática",
    price: 189.90,
    region: "Douro",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
    rating: 4.9,
    year: 2019,
    grapeVariety: ["Touriga Nacional", "Touriga Franca", "Tinta Roriz"],
    alcoholContent: "14.5%",
    recommended: true,
    trending: true,
    winemaker: "Quinta do Crasto",
    servingTemp: "16-18°C",
    agingPotential: "10-15 anos",
    tastingNotes: [
      "Aromas intensos de frutas vermelhas maduras",
      "Notas de especiarias e chocolate",
      "Taninos sedosos e bem integrados",
      "Final longo e persistente"
    ],
    foodPairing: [
      "Carnes vermelhas grelhadas",
      "Queijos curados portugueses",
      "Caça e pratos robustos",
      "Bacalhau à Brás"
    ],
    awards: ["Medalha de Ouro - Decanter 2020", "95 pontos - Wine Enthusiast"]
  },
  {
    id: 2,
    name: "Vinho Verde Quinta da Aveleda",
    description: "Vinho branco fresco e aromático da região dos Vinhos Verdes",
    price: 45.90,
    region: "Vinho Verde",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400&h=300&fit=crop",
    rating: 4.7,
    year: 2022,
    grapeVariety: ["Loureiro", "Alvarinho", "Trajadura"],
    alcoholContent: "11.5%",
    recommended: true,
    trending: true,
    winemaker: "Quinta da Aveleda",
    servingTemp: "8-10°C",
    agingPotential: "2-3 anos",
    tastingNotes: [
      "Aromas cítricos e florais",
      "Frescor e leveza no paladar",
      "Ligeira efervescência natural",
      "Final refrescante e limpo"
    ],
    foodPairing: [
      "Frutos do mar e mariscos",
      "Saladas frescas",
      "Peixes grelhados",
      "Petiscos portugueses"
    ],
    awards: ["Melhor Vinho Verde 2022 - Revista de Vinhos"]
  },
  {
    id: 3,
    name: "Barca Velha Casa Ferreirinha",
    description: "Ícone dos vinhos portugueses, produzido apenas em anos excecionais",
    price: 890.90,
    region: "Douro",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&h=300&fit=crop",
    rating: 5.0,
    year: 2016,
    grapeVariety: ["Touriga Nacional", "Tinta Roriz", "Touriga Franca", "Tinta Barroca"],
    alcoholContent: "13.5%",
    recommended: true,
    winemaker: "Casa Ferreirinha",
    servingTemp: "16-18°C",
    agingPotential: "20-30 anos",
    tastingNotes: [
      "Complexidade aromática extraordinária",
      "Frutas negras, especiarias e tabaco",
      "Estrutura elegante e equilibrada",
      "Final extremamente longo e sofisticado"
    ],
    foodPairing: [
      "Carnes de caça nobres",
      "Cordeiro assado",
      "Queijos portugueses premium",
      "Pratos de alta gastronomia"
    ],
    awards: [
      "98 pontos - Robert Parker",
      "Melhor Vinho Português - Decanter",
      "Vinho do Ano 2018"
    ]
  },
  {
    id: 4,
    name: "Alvarinho Soalheiro",
    description: "Vinho branco premium da sub-região de Melgaço, elegante e mineral",
    price: 78.90,
    region: "Vinho Verde - Melgaço",
    image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=300&fit=crop",
    rating: 4.8,
    year: 2021,
    grapeVariety: ["Alvarinho"],
    alcoholContent: "13%",
    recommended: true,
    trending: true,
    winemaker: "Quinta de Soalheiro",
    servingTemp: "10-12°C",
    agingPotential: "5-7 anos",
    tastingNotes: [
      "Aromas de pêssego e maracujá",
      "Mineralidade marcante",
      "Acidez vibrante e refrescante",
      "Final persistente e elegante"
    ],
    foodPairing: [
      "Polvo à lagareiro",
      "Sushi e sashimi",
      "Queijos frescos",
      "Arroz de marisco"
    ],
    awards: ["94 pontos - Wine Spectator", "Melhor Alvarinho 2021"]
  },
  {
    id: 5,
    name: "Pêra Manca Tinto",
    description: "Vinho tinto icônico do Alentejo, produção limitada",
    price: 450.90,
    region: "Alentejo",
    image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&h=300&fit=crop",
    rating: 4.9,
    year: 2018,
    grapeVariety: ["Aragonês", "Trincadeira", "Cabernet Sauvignon"],
    alcoholContent: "14%",
    recommended: true,
    winemaker: "Fundação Eugénio de Almeida",
    servingTemp: "16-18°C",
    agingPotential: "15-20 anos",
    tastingNotes: [
      "Concentração e elegância",
      "Frutas negras maduras",
      "Notas de especiarias e baunilha",
      "Taninos refinados e sedosos"
    ],
    foodPairing: [
      "Cozido à portuguesa",
      "Carnes de caça",
      "Queijos curados",
      "Pratos de carne robustos"
    ],
    awards: ["96 pontos - Wine Advocate", "Top 100 Vinhos do Mundo"]
  },
  {
    id: 6,
    name: "Niepoort Redoma Branco",
    description: "Vinho branco complexo e elegante do Douro",
    price: 125.90,
    region: "Douro",
    image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&h=300&fit=crop",
    rating: 4.8,
    year: 2020,
    grapeVariety: ["Rabigato", "Códega", "Donzelinho", "Viosinho"],
    alcoholContent: "13%",
    recommended: true,
    winemaker: "Niepoort",
    servingTemp: "12-14°C",
    agingPotential: "8-10 anos",
    tastingNotes: [
      "Aromas de frutas brancas e flores",
      "Mineralidade pronunciada",
      "Textura cremosa e elegante",
      "Final longo e complexo"
    ],
    foodPairing: [
      "Peixes gordos grelhados",
      "Frango assado",
      "Risoto de cogumelos",
      "Queijos semi-curados"
    ],
    awards: ["93 pontos - Wine Enthusiast"]
  },
  {
    id: 7,
    name: "Chryseia",
    description: "Vinho tinto premium resultado da parceria Prats & Symington",
    price: 280.90,
    region: "Douro",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
    rating: 4.9,
    year: 2019,
    grapeVariety: ["Touriga Nacional", "Touriga Franca"],
    alcoholContent: "14%",
    recommended: true,
    trending: true,
    winemaker: "Prats & Symington",
    servingTemp: "16-18°C",
    agingPotential: "12-15 anos",
    tastingNotes: [
      "Elegância e potência equilibradas",
      "Frutas vermelhas e negras",
      "Especiarias e notas florais",
      "Taninos refinados e sedosos"
    ],
    foodPairing: [
      "Picanha grelhada",
      "Cordeiro assado",
      "Queijos portugueses",
      "Pratos de carne elaborados"
    ],
    awards: ["95 pontos - Robert Parker", "Melhor Vinho do Douro 2020"]
  },
  {
    id: 8,
    name: "Esporão Reserva Tinto",
    description: "Vinho tinto elegante e equilibrado do Alentejo",
    price: 95.90,
    region: "Alentejo",
    image: "https://images.unsplash.com/photo-1566754436306-0b4c01c5e5c0?w=400&h=300&fit=crop",
    rating: 4.7,
    year: 2020,
    grapeVariety: ["Aragonês", "Alicante Bouschet", "Cabernet Sauvignon", "Touriga Nacional"],
    alcoholContent: "14.5%",
    recommended: true,
    winemaker: "Herdade do Esporão",
    servingTemp: "16-18°C",
    agingPotential: "8-10 anos",
    tastingNotes: [
      "Frutas vermelhas maduras",
      "Notas de especiarias e chocolate",
      "Taninos macios e integrados",
      "Final persistente e harmonioso"
    ],
    foodPairing: [
      "Carnes grelhadas",
      "Massas com molho de tomate",
      "Queijos médios",
      "Francesinha"
    ],
    awards: ["92 pontos - Wine Spectator"]
  },
  {
    id: 9,
    name: "Quinta do Vallado Touriga Nacional",
    description: "Monovarietal expressivo da casta mais nobre portuguesa",
    price: 165.90,
    region: "Douro",
    image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&h=300&fit=crop",
    rating: 4.8,
    year: 2019,
    grapeVariety: ["Touriga Nacional"],
    alcoholContent: "14%",
    trending: true,
    winemaker: "Quinta do Vallado",
    servingTemp: "16-18°C",
    agingPotential: "10-12 anos",
    tastingNotes: [
      "Aromas intensos de violetas",
      "Frutas negras concentradas",
      "Estrutura poderosa e elegante",
      "Final longo e complexo"
    ],
    foodPairing: [
      "Carnes vermelhas nobres",
      "Caça",
      "Queijos curados intensos",
      "Polvo à lagareiro"
    ],
    awards: ["94 pontos - Wine Advocate"]
  },
  {
    id: 10,
    name: "Mateus Rosé",
    description: "Vinho rosé icônico português, fresco e versátil",
    price: 35.90,
    region: "Bairrada",
    image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&h=300&fit=crop",
    rating: 4.5,
    year: 2022,
    grapeVariety: ["Baga", "Touriga Nacional", "Tinta Roriz"],
    alcoholContent: "11%",
    trending: true,
    winemaker: "Sogrape Vinhos",
    servingTemp: "8-10°C",
    agingPotential: "1-2 anos",
    tastingNotes: [
      "Aromas de frutas vermelhas frescas",
      "Ligeiramente efervescente",
      "Refrescante e fácil de beber",
      "Final suave e agradável"
    ],
    foodPairing: [
      "Saladas e petiscos",
      "Pratos leves de verão",
      "Sushi",
      "Sobremesas leves"
    ]
  },
  {
    id: 11,
    name: "Quinta do Noval Vintage Port",
    description: "Vinho do Porto vintage excepcional, para ocasiões especiais",
    price: 650.90,
    region: "Douro - Porto",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
    rating: 5.0,
    year: 2017,
    grapeVariety: ["Touriga Nacional", "Touriga Franca", "Tinto Cão", "Sousão"],
    alcoholContent: "20%",
    recommended: true,
    winemaker: "Quinta do Noval",
    servingTemp: "16-18°C",
    agingPotential: "30-50 anos",
    tastingNotes: [
      "Concentração extraordinária",
      "Frutas negras e especiarias",
      "Doçura equilibrada",
      "Final infinito e complexo"
    ],
    foodPairing: [
      "Queijos azuis",
      "Chocolate amargo",
      "Sobremesas ricas",
      "Apreciação solo"
    ],
    awards: ["100 pontos - Robert Parker", "Vinho do Porto do Ano"]
  },
  {
    id: 12,
    name: "Dão Quinta dos Roques Reserva",
    description: "Vinho tinto elegante da região do Dão",
    price: 68.90,
    region: "Dão",
    image: "https://images.unsplash.com/photo-1566754436306-0b4c01c5e5c0?w=400&h=300&fit=crop",
    rating: 4.7,
    year: 2019,
    grapeVariety: ["Touriga Nacional", "Alfrocheiro", "Tinta Roriz"],
    alcoholContent: "13.5%",
    winemaker: "Quinta dos Roques",
    servingTemp: "16-18°C",
    agingPotential: "8-10 anos",
    tastingNotes: [
      "Elegância e finesse",
      "Frutas vermelhas e violetas",
      "Taninos sedosos",
      "Final harmonioso e persistente"
    ],
    foodPairing: [
      "Cabrito assado",
      "Leitão à bairrada",
      "Queijos da serra",
      "Cozido à portuguesa"
    ],
    awards: ["91 pontos - Wine Enthusiast"]
  }
]

const regions = ["Todas", "Douro", "Vinho Verde", "Alentejo", "Dão", "Bairrada", "Douro - Porto"]

export default function VinhosPage() {
  const [selectedRegion, setSelectedRegion] = useState("Todas")
  const [showOnlyRecommended, setShowOnlyRecommended] = useState(false)
  const [selectedWine, setSelectedWine] = useState<PortugueseWine | null>(null)

  const filteredWines = portugueseWines.filter(wine => {
    const matchesRegion = selectedRegion === "Todas" || wine.region === selectedRegion
    const matchesRecommended = !showOnlyRecommended || wine.recommended
    return matchesRegion && matchesRecommended
  })

  const recommendedWines = portugueseWines.filter(w => w.recommended)
  const trendingWines = portugueseWines.filter(w => w.trending)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-red-50 to-amber-50 dark:from-slate-950 dark:via-purple-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-purple-200 dark:border-purple-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="icon" className="hover:bg-purple-100 dark:hover:bg-purple-900">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-red-700 flex items-center justify-center shadow-lg">
                <Wine className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-700 to-red-700 bg-clip-text text-transparent">
                  Vinhos de Portugal
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">Os Melhores Vinhos Portugueses</p>
              </div>
            </div>
            
            <Button
              variant={showOnlyRecommended ? "default" : "outline"}
              onClick={() => setShowOnlyRecommended(!showOnlyRecommended)}
              className={`gap-2 ${
                showOnlyRecommended
                  ? "bg-gradient-to-r from-purple-600 to-red-700 hover:from-purple-700 hover:to-red-800"
                  : "hover:bg-purple-50 dark:hover:bg-purple-950"
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              <span className="hidden sm:inline">Recomendados</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 via-red-700 to-amber-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Grape className="w-16 h-16 mx-auto mb-4 animate-bounce" />
            <h2 className="text-4xl font-bold mb-4">Os Melhores Vinhos de Portugal</h2>
            <p className="text-lg text-white/90 mb-6">
              Descubra a excelência dos vinhos portugueses. Das regiões mais prestigiadas às castas mais nobres,
              cada garrafa conta a história de séculos de tradição vinícola.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <Award className="w-4 h-4" />
                <span>Vinhos Premiados</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <MapPin className="w-4 h-4" />
                <span>Todas as Regiões</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <Grape className="w-4 h-4" />
                <span>Castas Nobres</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Award className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Vinhos Recomendados pelo Sommelier
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {recommendedWines.slice(0, 4).map((wine) => (
            <Card key={wine.id} className="p-4 bg-gradient-to-br from-purple-50 to-red-50 dark:from-purple-950 dark:to-red-950 border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all cursor-pointer" onClick={() => setSelectedWine(wine)}>
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={wine.image} alt={wine.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 line-clamp-1 mb-1">
                    {wine.name}
                  </h3>
                  <Badge variant="outline" className="mb-2 text-xs">{wine.region}</Badge>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs font-semibold">{wine.rating}</span>
                    </div>
                    <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                      R$ {wine.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="container mx-auto px-4 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-red-600" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Em Alta Agora
          </h2>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {trendingWines.map((wine) => (
            <div
              key={wine.id}
              onClick={() => setSelectedWine(wine)}
              className="flex-shrink-0 w-64 bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="relative h-40">
                <img src={wine.image} alt={wine.name} className="w-full h-full object-cover" />
                <Badge className="absolute top-3 right-3 bg-red-600 text-white border-0">
                  🔥 Trending
                </Badge>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1 line-clamp-1">{wine.name}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{wine.region} • {wine.year}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">{wine.rating}</span>
                  </div>
                  <span className="text-lg font-bold text-red-600">
                    R$ {wine.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Regions Filter */}
      <div className="sticky top-[73px] z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-y border-purple-200 dark:border-purple-800">
        <div className="container mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {regions.map((region) => (
              <Button
                key={region}
                variant={selectedRegion === region ? "default" : "outline"}
                onClick={() => setSelectedRegion(region)}
                className={`whitespace-nowrap transition-all ${
                  selectedRegion === region
                    ? "bg-gradient-to-r from-purple-600 to-red-700 hover:from-purple-700 hover:to-red-800 shadow-lg"
                    : "hover:bg-purple-50 dark:hover:bg-purple-950"
                }`}
              >
                {region}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Wines Grid */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {selectedRegion === "Todas" ? "Todos os Vinhos" : `Vinhos do ${selectedRegion}`}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            {filteredWines.length} {filteredWines.length === 1 ? "vinho disponível" : "vinhos disponíveis"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredWines.map((wine) => (
            <div
              key={wine.id}
              onClick={() => setSelectedWine(wine)}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={wine.image}
                  alt={wine.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {wine.recommended && (
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-red-700 text-white border-0 shadow-lg">
                    <Award className="w-3 h-3 mr-1" />
                    Recomendado
                  </Badge>
                )}
                <Badge className="absolute top-3 right-3 bg-slate-900/80 text-white border-0">
                  {wine.year}
                </Badge>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {wine.name}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-500 ml-2">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">{wine.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-600">{wine.region}</span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                  {wine.description}
                </p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {wine.grapeVariety.slice(0, 2).map((grape, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        <Grape className="w-3 h-3 mr-1" />
                        {grape}
                      </Badge>
                    ))}
                    {wine.grapeVariety.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{wine.grapeVariety.length - 2}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                  <div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-red-700 bg-clip-text text-transparent">
                      R$ {wine.price.toFixed(2)}
                    </span>
                  </div>
                  <Button className="bg-gradient-to-r from-purple-600 to-red-700 hover:from-purple-700 hover:to-red-800 shadow-lg gap-2">
                    <BookOpen className="w-4 h-4" />
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredWines.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍷</div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Nenhum vinho encontrado
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Tente selecionar outra região
            </p>
          </div>
        )}
      </main>

      {/* Wine Detail Modal */}
      <Dialog open={!!selectedWine} onOpenChange={() => setSelectedWine(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedWine && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-2 flex-wrap">
                  {selectedWine.name}
                  <Badge className="bg-purple-600">{selectedWine.region}</Badge>
                  <Badge variant="outline">{selectedWine.year}</Badge>
                </DialogTitle>
                <DialogDescription className="text-base">
                  {selectedWine.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                <img
                  src={selectedWine.image}
                  alt={selectedWine.name}
                  className="w-full h-64 object-cover rounded-xl"
                />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg text-center">
                    <Star className="w-5 h-5 mx-auto mb-1 text-yellow-500 fill-current" />
                    <p className="text-sm font-semibold">{selectedWine.rating}/5.0</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Avaliação</p>
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg text-center">
                    <Wine className="w-5 h-5 mx-auto mb-1 text-red-600" />
                    <p className="text-sm font-semibold">{selectedWine.alcoholContent}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Teor Alcoólico</p>
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg text-center">
                    <MapPin className="w-5 h-5 mx-auto mb-1 text-purple-600" />
                    <p className="text-sm font-semibold">{selectedWine.servingTemp}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Temperatura</p>
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg text-center">
                    <Award className="w-5 h-5 mx-auto mb-1 text-green-600" />
                    <p className="text-sm font-semibold">{selectedWine.agingPotential}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Guarda</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                    <Grape className="w-5 h-5 text-purple-600" />
                    Castas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedWine.grapeVariety.map((grape, index) => (
                      <Badge key={index} variant="outline" className="text-sm">
                        {grape}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                    <span>👃</span> Notas de Prova
                  </h3>
                  <ul className="space-y-2">
                    {selectedWine.tastingNotes.map((note, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">✓</span>
                        <span className="text-slate-700 dark:text-slate-300">{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                    <span>🍽️</span> Harmonização
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedWine.foodPairing.map((food, index) => (
                      <div key={index} className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-3 rounded-lg">
                        <span className="text-red-600">•</span>
                        <span className="text-slate-700 dark:text-slate-300">{food}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedWine.awards && selectedWine.awards.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-500" />
                      Prêmios e Reconhecimentos
                    </h3>
                    <div className="space-y-2">
                      {selectedWine.awards.map((award, index) => (
                        <div key={index} className="flex items-center gap-2 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950 dark:to-amber-950 p-3 rounded-lg">
                          <span className="text-yellow-600">🏆</span>
                          <span className="text-slate-700 dark:text-slate-300 font-semibold">{award}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Produtor: {selectedWine.winemaker}</p>
                    <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-red-700 bg-clip-text text-transparent">
                      R$ {selectedWine.price.toFixed(2)}
                    </p>
                  </div>
                  <Button
                    className="bg-gradient-to-r from-purple-600 to-red-700 hover:from-purple-700 hover:to-red-800 shadow-lg"
                  >
                    Adicionar ao Carrinho
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-purple-200 dark:border-purple-800 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-600 dark:text-slate-400">
            <p className="font-semibold mb-2">🍷 Vinhos de Portugal - Excelência em Cada Garrafa</p>
            <p className="text-sm">Beba com moderação. Venda proibida para menores de 18 anos.</p>
            <p className="text-xs mt-2">Descubra a tradição vinícola portuguesa através dos melhores produtores e regiões</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
