"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, ShoppingCart, Star, Clock, ChefHat, Wine, BookOpen, User, Mail, Phone, CreditCard, Edit2, Save, Lock, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

// ============================================
// 💰 CONFIGURE SEUS DADOS PARA RECEBER PAGAMENTOS
// ============================================
// Agora você pode editar diretamente na interface!
// Clique no botão "Informações do Chef" e depois em "Editar"

interface Recipe {
  id: number
  name: string
  description: string
  price: number
  category: string
  image: string
  rating: number
  prepTime: string
  servings: number
  difficulty: string
  isPopular?: boolean
  ingredients: string[]
  instructions: string[]
  origin: string
}

interface Wine {
  id: number
  name: string
  region: string
  price: number
  rating: number
  image: string
}

interface OwnerInfo {
  name: string
  email: string
  phone: string
  pix: string
  iban: string
  mbway: string
}

const topWines: Wine[] = [
  {
    id: 1,
    name: "Quinta do Crasto Reserva",
    region: "Douro",
    price: 189.90,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Vinho Verde Aveleda",
    region: "Vinho Verde",
    price: 45.90,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Barca Velha",
    region: "Douro",
    price: 890.90,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Alvarinho Soalheiro",
    region: "Melgaço",
    price: 78.90,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=300&fit=crop"
  }
]

// 110 RECEITAS PORTUGUESAS COMPLETAS
const portugueseRecipes: Recipe[] = [
  // PRATOS PRINCIPAIS (40 receitas)
  {
    id: 1,
    name: "Bacalhau à Brás",
    description: "Prato tradicional português com bacalhau desfiado, batata palha, ovos e azeitonas",
    price: 45.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "45 min",
    servings: 4,
    difficulty: "Médio",
    isPopular: true,
    origin: "Lisboa",
    ingredients: [
      "500g de bacalhau demolhado",
      "500g de batata palha",
      "6 ovos",
      "2 cebolas grandes",
      "3 dentes de alho",
      "Azeitonas pretas",
      "Salsa fresca",
      "Azeite português",
      "Sal e pimenta"
    ],
    instructions: [
      "Cozinhe o bacalhau em água fervente por 10 minutos e desfie",
      "Refogue a cebola e o alho no azeite até dourar",
      "Adicione o bacalhau desfiado e misture bem",
      "Acrescente a batata palha e misture delicadamente",
      "Bata os ovos e adicione à mistura, mexendo até cremoso",
      "Finalize com azeitonas e salsa picada",
      "Sirva quente acompanhado de vinho branco português"
    ]
  },
  {
    id: 2,
    name: "Bacalhau à Gomes de Sá",
    description: "Bacalhau gratinado com batatas, cebolas e ovos cozidos",
    price: 48.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1580959375944-0b7b9e7d4f3f?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h 15min",
    servings: 6,
    difficulty: "Médio",
    isPopular: true,
    origin: "Porto",
    ingredients: [
      "800g de bacalhau demolhado",
      "1kg de batatas",
      "3 cebolas grandes",
      "4 ovos cozidos",
      "Azeitonas pretas",
      "Salsa picada",
      "Azeite português",
      "Leite",
      "Alho"
    ],
    instructions: [
      "Cozinhe o bacalhau e desfie em lascas",
      "Cozinhe as batatas e corte em rodelas",
      "Refogue as cebolas em azeite até caramelizar",
      "Monte camadas em travessa: batata, bacalhau, cebola",
      "Adicione ovos cozidos fatiados e azeitonas",
      "Regue com azeite e leite",
      "Leve ao forno a 180°C por 30 minutos"
    ]
  },
  {
    id: 3,
    name: "Bacalhau com Natas",
    description: "Bacalhau gratinado com natas, batata frita e queijo",
    price: 52.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h",
    servings: 6,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "600g de bacalhau demolhado",
      "500g de batatas fritas palito",
      "500ml de natas",
      "1 cebola grande",
      "200g de queijo ralado",
      "2 dentes de alho",
      "Azeite",
      "Sal e pimenta"
    ],
    instructions: [
      "Cozinhe e desfie o bacalhau",
      "Refogue cebola e alho no azeite",
      "Adicione o bacalhau e as natas",
      "Monte em travessa alternando bacalhau e batata frita",
      "Cubra com queijo ralado",
      "Gratine no forno a 200°C por 20 minutos"
    ]
  },
  {
    id: 4,
    name: "Cozido à Portuguesa",
    description: "Ensopado tradicional com carnes variadas, enchidos e legumes frescos",
    price: 52.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "2h 30min",
    servings: 6,
    difficulty: "Médio",
    isPopular: true,
    origin: "Minho",
    ingredients: [
      "500g de carne de vaca",
      "300g de carne de porco",
      "200g de chouriço",
      "200g de morcela",
      "4 batatas médias",
      "2 cenouras",
      "1 repolho",
      "200g de feijão branco",
      "Sal grosso"
    ],
    instructions: [
      "Deixe o feijão de molho na véspera",
      "Cozinhe as carnes em água com sal grosso por 1h30",
      "Adicione os enchidos e cozinhe por mais 30 minutos",
      "Em panela separada, cozinhe os legumes",
      "Sirva tudo junto em travessa grande",
      "Acompanhe com arroz branco e vinho tinto"
    ]
  },
  {
    id: 5,
    name: "Arroz de Marisco",
    description: "Arroz cremoso com frutos do mar frescos e coentros",
    price: 58.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "50 min",
    servings: 4,
    difficulty: "Médio",
    isPopular: true,
    origin: "Costa Portuguesa",
    ingredients: [
      "400g de arroz carolino",
      "300g de camarão",
      "300g de amêijoas",
      "200g de lulas",
      "2 tomates maduros",
      "1 cebola",
      "4 dentes de alho",
      "Coentros frescos",
      "Vinho branco",
      "Azeite"
    ],
    instructions: [
      "Refogue a cebola e alho no azeite",
      "Adicione o tomate picado e deixe apurar",
      "Acrescente os mariscos e o vinho branco",
      "Adicione o arroz e água quente (2:1)",
      "Cozinhe em fogo médio por 18 minutos",
      "Finalize com coentros picados",
      "Sirva com limão e vinho branco gelado"
    ]
  },
  {
    id: 6,
    name: "Francesinha",
    description: "Sanduíche coberta com queijo derretido e molho especial picante",
    price: 38.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1619221882018-04f88a9d0b5f?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 min",
    servings: 2,
    difficulty: "Médio",
    isPopular: true,
    origin: "Porto",
    ingredients: [
      "4 fatias de pão de forma",
      "4 fatias de fiambre",
      "4 salsichas frescas",
      "2 bifes finos",
      "200g de queijo",
      "2 ovos",
      "Cerveja",
      "Molho de tomate",
      "Piri-piri",
      "Batatas fritas"
    ],
    instructions: [
      "Grelhe os bifes e as salsichas",
      "Monte o sanduíche com pão, fiambre, bife, salsicha",
      "Cubra com queijo fatiado",
      "Prepare o molho com cerveja, tomate e piri-piri",
      "Despeje o molho quente sobre o sanduíche",
      "Leve ao forno até o queijo derreter",
      "Sirva com batatas fritas e ovo estrelado"
    ]
  },
  {
    id: 7,
    name: "Polvo à Lagareiro",
    description: "Polvo assado com batatas a murro e azeite",
    price: 68.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1559847844-d9c4e5c7e4e7?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Médio",
    origin: "Beira Litoral",
    ingredients: [
      "1 polvo grande (1,5kg)",
      "1kg de batatas pequenas",
      "6 dentes de alho",
      "Azeite português abundante",
      "Sal grosso",
      "Pimenta",
      "Coentros"
    ],
    instructions: [
      "Cozinhe o polvo em água com sal por 40 minutos",
      "Cozinhe as batatas com pele",
      "Esmague levemente as batatas (a murro)",
      "Coloque polvo e batatas em assadeira",
      "Regue generosamente com azeite",
      "Adicione alho laminado",
      "Asse a 200°C por 20 minutos até dourar"
    ]
  },
  {
    id: 8,
    name: "Arroz de Pato",
    description: "Arroz de forno com pato desfiado e chouriço",
    price: 55.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "2h",
    servings: 6,
    difficulty: "Difícil",
    origin: "Braga",
    ingredients: [
      "1 pato inteiro",
      "500g de arroz carolino",
      "200g de chouriço",
      "1 cebola",
      "2 folhas de louro",
      "Vinho do Porto",
      "Laranja",
      "Bacon"
    ],
    instructions: [
      "Cozinhe o pato com cebola e louro por 1h30",
      "Desfie a carne do pato",
      "Cozinhe o arroz no caldo do pato",
      "Misture o pato desfiado ao arroz",
      "Adicione chouriço fatiado",
      "Cubra com bacon e leve ao forno",
      "Gratine a 200°C por 30 minutos"
    ]
  },
  {
    id: 9,
    name: "Carne de Porco à Alentejana",
    description: "Carne de porco com amêijoas e batatas fritas",
    price: 48.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h",
    servings: 4,
    difficulty: "Médio",
    origin: "Alentejo",
    ingredients: [
      "600g de carne de porco em cubos",
      "500g de amêijoas",
      "4 batatas",
      "3 dentes de alho",
      "Vinho branco",
      "Massa de pimentão",
      "Coentros",
      "Azeite"
    ],
    instructions: [
      "Marine a carne com alho, vinho e pimentão",
      "Frite as batatas em cubos",
      "Refogue a carne marinada",
      "Adicione as amêijoas e vinho branco",
      "Cozinhe até as amêijoas abrirem",
      "Misture as batatas fritas",
      "Finalize com coentros picados"
    ]
  },
  {
    id: 10,
    name: "Alheira de Mirandela",
    description: "Alheira grelhada com grelos e batata cozida",
    price: 32.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "30 min",
    servings: 2,
    difficulty: "Fácil",
    origin: "Trás-os-Montes",
    ingredients: [
      "2 alheiras de Mirandela",
      "300g de grelos",
      "4 batatas",
      "2 dentes de alho",
      "Azeite",
      "Sal",
      "1 ovo (opcional)"
    ],
    instructions: [
      "Cozinhe as batatas com pele",
      "Grelhe as alheiras até dourar",
      "Refogue os grelos com alho",
      "Sirva tudo junto",
      "Opcional: adicione ovo estrelado por cima"
    ]
  },
  {
    id: 11,
    name: "Leitão à Bairrada",
    description: "Leitão assado crocante ao estilo da Bairrada",
    price: 78.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 5.0,
    prepTime: "3h",
    servings: 8,
    difficulty: "Difícil",
    isPopular: true,
    origin: "Bairrada",
    ingredients: [
      "1 leitão de 6-7kg",
      "Sal grosso",
      "Pimenta",
      "Alho",
      "Banha de porco",
      "Vinho branco"
    ],
    instructions: [
      "Tempere o leitão com sal, pimenta e alho",
      "Deixe marinar por 12 horas",
      "Pincele com banha",
      "Asse em forno a lenha ou forno convencional a 180°C",
      "Regue com vinho branco durante o assado",
      "Asse por 2h30 até pele ficar crocante",
      "Sirva com batatas assadas e salada"
    ]
  },
  {
    id: 12,
    name: "Chanfana",
    description: "Cabrito ou borrego guisado em vinho tinto",
    price: 58.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "3h",
    servings: 6,
    difficulty: "Médio",
    origin: "Beira Baixa",
    ingredients: [
      "1,5kg de cabrito ou borrego",
      "1 garrafa de vinho tinto",
      "4 dentes de alho",
      "2 folhas de louro",
      "Massa de pimentão",
      "Banha",
      "Sal e pimenta"
    ],
    instructions: [
      "Marine a carne com vinho, alho e louro por 24h",
      "Aqueça a banha em panela de barro",
      "Adicione a carne marinada",
      "Cozinhe em fogo baixo por 2h30",
      "Adicione mais vinho se necessário",
      "Sirva com batatas cozidas ou arroz"
    ]
  },
  {
    id: 13,
    name: "Arroz de Cabidela",
    description: "Arroz com frango cozido no próprio sangue",
    price: 42.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Difícil",
    origin: "Minho",
    ingredients: [
      "1 frango inteiro",
      "Sangue do frango com vinagre",
      "400g de arroz",
      "1 cebola",
      "3 dentes de alho",
      "Vinho tinto",
      "Louro",
      "Sal e pimenta"
    ],
    instructions: [
      "Corte o frango em pedaços",
      "Refogue com cebola e alho",
      "Adicione vinho e louro",
      "Cozinhe por 40 minutos",
      "Adicione o arroz e água",
      "No final, adicione o sangue mexendo sempre",
      "Cozinhe até o arroz ficar cremoso"
    ]
  },
  {
    id: 14,
    name: "Feijoada à Portuguesa",
    description: "Feijoada com feijão vermelho e carnes variadas",
    price: 45.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "2h",
    servings: 6,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "500g de feijão vermelho",
      "300g de costela de porco",
      "200g de chouriço",
      "200g de morcela",
      "1 cebola",
      "2 cenouras",
      "Louro",
      "Sal"
    ],
    instructions: [
      "Deixe o feijão de molho na véspera",
      "Cozinhe o feijão com as carnes",
      "Adicione cebola, cenoura e louro",
      "Cozinhe por 1h30 em fogo baixo",
      "Adicione os enchidos nos últimos 30 minutos",
      "Sirva com arroz branco e couve"
    ]
  },
  {
    id: 15,
    name: "Caldeirada de Peixe",
    description: "Ensopado de peixe com batatas e tomate",
    price: 52.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h",
    servings: 6,
    difficulty: "Médio",
    origin: "Costa Portuguesa",
    ingredients: [
      "1kg de peixe variado",
      "500g de batatas",
      "3 tomates",
      "1 cebola",
      "1 pimento",
      "Coentros",
      "Vinho branco",
      "Azeite"
    ],
    instructions: [
      "Corte o peixe em postas",
      "Refogue cebola, tomate e pimento",
      "Adicione as batatas em rodelas",
      "Coloque o peixe por cima",
      "Regue com vinho branco e azeite",
      "Cozinhe em fogo baixo por 30 minutos",
      "Finalize com coentros"
    ]
  },
  {
    id: 16,
    name: "Rojões à Minhota",
    description: "Carne de porco frita com batatas e molho",
    price: 38.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Médio",
    origin: "Minho",
    ingredients: [
      "800g de carne de porco em cubos",
      "Vinho branco",
      "Alho",
      "Louro",
      "Banha",
      "Batatas",
      "Sal e pimenta"
    ],
    instructions: [
      "Marine a carne com vinho, alho e louro",
      "Deixe marinar por 2 horas",
      "Frite a carne na banha até dourar",
      "Frite as batatas separadamente",
      "Sirva tudo junto bem quente"
    ]
  },
  {
    id: 17,
    name: "Açorda Alentejana",
    description: "Sopa de pão com alho, coentros e ovo escalfado",
    price: 28.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "30 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Alentejo",
    ingredients: [
      "300g de pão alentejano",
      "6 dentes de alho",
      "Coentros frescos",
      "4 ovos",
      "Azeite português",
      "Sal",
      "Água quente"
    ],
    instructions: [
      "Esmague o alho com sal",
      "Adicione coentros picados",
      "Junte o pão em pedaços",
      "Regue com azeite abundante",
      "Adicione água quente",
      "Mexa até formar papa",
      "Sirva com ovo escalfado por cima"
    ]
  },
  {
    id: 18,
    name: "Sarrabulho",
    description: "Guisado de sangue de porco com carnes e arroz",
    price: 35.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.4,
    prepTime: "2h",
    servings: 6,
    difficulty: "Difícil",
    origin: "Minho",
    ingredients: [
      "Sangue de porco",
      "300g de carne de porco",
      "200g de chouriço",
      "Cominho",
      "Vinho tinto",
      "Cebola",
      "Louro"
    ],
    instructions: [
      "Cozinhe as carnes com cebola e louro",
      "Adicione o sangue misturado com vinagre",
      "Tempere com cominho",
      "Adicione vinho tinto",
      "Cozinhe em fogo baixo mexendo sempre",
      "Sirva com arroz branco"
    ]
  },
  {
    id: 19,
    name: "Tripas à Moda do Porto",
    description: "Tripas com feijão branco e enchidos",
    price: 42.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "3h",
    servings: 6,
    difficulty: "Difícil",
    origin: "Porto",
    ingredients: [
      "500g de tripas limpas",
      "300g de feijão branco",
      "200g de chouriço",
      "1 galinha",
      "Cenoura",
      "Louro",
      "Cominho"
    ],
    instructions: [
      "Deixe o feijão de molho",
      "Cozinhe as tripas por 2 horas",
      "Cozinhe o feijão com a galinha",
      "Adicione as tripas cortadas",
      "Adicione chouriço e temperos",
      "Cozinhe mais 30 minutos",
      "Sirva com arroz branco"
    ]
  },
  {
    id: 20,
    name: "Arroz de Tamboril",
    description: "Arroz cremoso com tamboril e camarão",
    price: 62.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "50 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Costa Portuguesa",
    ingredients: [
      "600g de tamboril",
      "200g de camarão",
      "400g de arroz",
      "Tomate",
      "Cebola",
      "Coentros",
      "Vinho branco",
      "Azeite"
    ],
    instructions: [
      "Corte o tamboril em cubos",
      "Refogue cebola e tomate",
      "Adicione o tamboril e camarão",
      "Adicione vinho branco",
      "Junte o arroz e água",
      "Cozinhe por 18 minutos",
      "Finalize com coentros"
    ]
  },
  {
    id: 21,
    name: "Ensopado de Borrego",
    description: "Borrego guisado com batatas e ervas",
    price: 55.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "2h",
    servings: 6,
    difficulty: "Médio",
    origin: "Alentejo",
    ingredients: [
      "1kg de borrego",
      "6 batatas",
      "2 cebolas",
      "Alho",
      "Vinho tinto",
      "Louro",
      "Hortelã"
    ],
    instructions: [
      "Corte o borrego em pedaços",
      "Refogue com cebola e alho",
      "Adicione vinho e louro",
      "Cozinhe por 1h30",
      "Adicione batatas em cubos",
      "Cozinhe mais 30 minutos",
      "Finalize com hortelã"
    ]
  },
  {
    id: 22,
    name: "Pataniscas de Bacalhau",
    description: "Bolinhos fritos de bacalhau com salsa",
    price: 32.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Lisboa",
    ingredients: [
      "300g de bacalhau desfiado",
      "200g de farinha",
      "2 ovos",
      "Salsa",
      "Cebola",
      "Alho",
      "Fermento",
      "Óleo para fritar"
    ],
    instructions: [
      "Misture farinha, ovos e fermento",
      "Adicione bacalhau desfiado",
      "Junte salsa, cebola e alho picados",
      "Deixe descansar 30 minutos",
      "Frite colheradas em óleo quente",
      "Escorra em papel absorvente",
      "Sirva quente com arroz de tomate"
    ]
  },
  {
    id: 23,
    name: "Ameijoas à Bulhão Pato",
    description: "Amêijoas ao vapor com alho, coentros e limão",
    price: 38.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "20 min",
    servings: 4,
    difficulty: "Fácil",
    isPopular: true,
    origin: "Lisboa",
    ingredients: [
      "1kg de amêijoas",
      "4 dentes de alho",
      "Coentros frescos",
      "Azeite",
      "Vinho branco",
      "Limão",
      "Sal e pimenta"
    ],
    instructions: [
      "Deixe as amêijoas em água com sal por 2 horas",
      "Refogue o alho no azeite",
      "Adicione as amêijoas",
      "Regue com vinho branco",
      "Tape e cozinhe até abrirem",
      "Adicione coentros e sumo de limão",
      "Sirva com pão torrado"
    ]
  },
  {
    id: 24,
    name: "Peixinhos da Horta",
    description: "Feijão verde frito em tempura",
    price: 25.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "30 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "400g de feijão verde",
      "200g de farinha",
      "2 ovos",
      "Cerveja",
      "Sal",
      "Óleo para fritar"
    ],
    instructions: [
      "Cozinhe o feijão verde al dente",
      "Prepare massa com farinha, ovos e cerveja",
      "Passe o feijão na massa",
      "Frite em óleo quente",
      "Escorra bem",
      "Sirva quente com arroz de tomate"
    ]
  },
  {
    id: 25,
    name: "Caldo Verde",
    description: "Sopa tradicional de couve galega com chouriço",
    price: 22.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "40 min",
    servings: 6,
    difficulty: "Fácil",
    isPopular: true,
    origin: "Minho",
    ingredients: [
      "500g de couve galega",
      "4 batatas",
      "200g de chouriço",
      "1 cebola",
      "Azeite",
      "Sal"
    ],
    instructions: [
      "Cozinhe batatas com cebola",
      "Triture até obter puré",
      "Adicione a couve cortada fininha",
      "Cozinhe por 5 minutos",
      "Adicione rodelas de chouriço",
      "Regue com azeite cru",
      "Sirva com broa de milho"
    ]
  },
  {
    id: 26,
    name: "Sopa da Pedra",
    description: "Sopa rica com feijão, carnes e enchidos",
    price: 28.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h 30min",
    servings: 6,
    difficulty: "Médio",
    origin: "Almeirim",
    ingredients: [
      "300g de feijão vermelho",
      "200g de carne de porco",
      "100g de chouriço",
      "Batata",
      "Cenoura",
      "Couve",
      "Orelha de porco"
    ],
    instructions: [
      "Cozinhe o feijão com as carnes",
      "Adicione batata e cenoura",
      "Junte a couve cortada",
      "Adicione chouriço fatiado",
      "Tempere a gosto",
      "Cozinhe até tudo ficar macio",
      "Sirva bem quente"
    ]
  },
  {
    id: 27,
    name: "Açorda de Marisco",
    description: "Açorda com camarão, amêijoas e coentros",
    price: 48.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Alentejo",
    ingredients: [
      "300g de pão alentejano",
      "300g de camarão",
      "300g de amêijoas",
      "Alho",
      "Coentros",
      "Azeite",
      "Ovos"
    ],
    instructions: [
      "Cozinhe os mariscos",
      "Esmague alho com coentros",
      "Adicione pão em pedaços",
      "Regue com caldo dos mariscos",
      "Adicione azeite",
      "Junte os mariscos",
      "Sirva com ovo escalfado"
    ]
  },
  {
    id: 28,
    name: "Sopa de Peixe",
    description: "Sopa cremosa de peixe com legumes",
    price: 32.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "50 min",
    servings: 6,
    difficulty: "Médio",
    origin: "Costa Portuguesa",
    ingredients: [
      "800g de peixe variado",
      "Batata",
      "Cenoura",
      "Tomate",
      "Cebola",
      "Coentros",
      "Azeite"
    ],
    instructions: [
      "Cozinhe o peixe com legumes",
      "Retire o peixe e limpe",
      "Triture os legumes",
      "Volte o peixe à sopa",
      "Tempere a gosto",
      "Finalize com coentros",
      "Sirva com pão torrado"
    ]
  },
  {
    id: 29,
    name: "Gaspacho à Alentejana",
    description: "Sopa fria de tomate com pão e legumes",
    price: 24.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "20 min + refrigeração",
    servings: 4,
    difficulty: "Fácil",
    origin: "Alentejo",
    ingredients: [
      "1kg de tomate maduro",
      "1 pepino",
      "1 pimento verde",
      "Pão alentejano",
      "Alho",
      "Azeite",
      "Vinagre",
      "Orégãos"
    ],
    instructions: [
      "Triture tomate, pepino e pimento",
      "Adicione pão demolhado",
      "Tempere com alho, azeite e vinagre",
      "Bata tudo até ficar cremoso",
      "Leve ao frigorífico por 2 horas",
      "Sirva bem frio",
      "Decore com legumes picados"
    ]
  },
  {
    id: 30,
    name: "Canja de Galinha",
    description: "Sopa reconfortante de galinha com arroz",
    price: 26.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "1 galinha",
      "200g de arroz",
      "Cenoura",
      "Cebola",
      "Hortelã",
      "Limão",
      "Sal"
    ],
    instructions: [
      "Cozinhe a galinha com cenoura e cebola",
      "Retire a galinha e desfie",
      "Coe o caldo",
      "Cozinhe o arroz no caldo",
      "Volte a galinha desfiada",
      "Adicione hortelã",
      "Sirva com gotas de limão"
    ]
  },
  {
    id: 31,
    name: "Pastéis de Nata",
    description: "Famosos pastéis de creme com massa folhada crocante e canela",
    price: 18.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop",
    rating: 5.0,
    prepTime: "1h",
    servings: 12,
    difficulty: "Difícil",
    isPopular: true,
    origin: "Belém, Lisboa",
    ingredients: [
      "300g de massa folhada",
      "500ml de leite",
      "200g de açúcar",
      "6 gemas",
      "30g de farinha",
      "Casca de limão",
      "Canela em pó",
      "Açúcar de confeiteiro"
    ],
    instructions: [
      "Forre forminhas com a massa folhada",
      "Ferva o leite com casca de limão e açúcar",
      "Misture as gemas com farinha",
      "Adicione o leite quente às gemas mexendo sempre",
      "Despeje nas forminhas e leve ao forno a 250°C",
      "Asse por 15-20 minutos até dourar",
      "Polvilhe com canela e açúcar de confeiteiro"
    ]
  },
  {
    id: 32,
    name: "Arroz Doce",
    description: "Arroz cremoso com leite, canela e casca de limão",
    price: 22.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "45 min",
    servings: 6,
    difficulty: "Médio",
    isPopular: true,
    origin: "Portugal",
    ingredients: [
      "200g de arroz carolino",
      "1L de leite",
      "200g de açúcar",
      "6 gemas",
      "Casca de limão",
      "Pau de canela",
      "Canela em pó"
    ],
    instructions: [
      "Cozinhe o arroz em água com casca de limão",
      "Adicione o leite quente aos poucos",
      "Junte o açúcar e pau de canela",
      "Cozinhe mexendo até cremoso",
      "Retire do fogo e adicione gemas",
      "Mexa bem e despeje em travessa",
      "Decore com canela em pó"
    ]
  },
  {
    id: 33,
    name: "Pudim Abade de Priscos",
    description: "Pudim rico com bacon, vinho do Porto e amêndoas",
    price: 35.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h 30min",
    servings: 8,
    difficulty: "Difícil",
    origin: "Braga",
    ingredients: [
      "12 gemas",
      "300g de açúcar",
      "100g de bacon",
      "100ml de vinho do Porto",
      "Casca de limão",
      "Água",
      "Caramelo"
    ],
    instructions: [
      "Faça caramelo e forre a forma",
      "Ferva água com açúcar e casca de limão",
      "Bata as gemas",
      "Adicione a calda às gemas",
      "Junte bacon picado e vinho do Porto",
      "Despeje na forma e cozinhe em banho-maria",
      "Deixe esfriar e desenforme"
    ]
  },
  {
    id: 34,
    name: "Leite Creme",
    description: "Creme de leite queimado com açúcar caramelizado",
    price: 24.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "40 min",
    servings: 6,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "1L de leite",
      "8 gemas",
      "200g de açúcar",
      "50g de farinha",
      "Casca de limão",
      "Açúcar para queimar"
    ],
    instructions: [
      "Ferva o leite com casca de limão",
      "Misture gemas, açúcar e farinha",
      "Adicione o leite quente mexendo",
      "Volte ao fogo até engrossar",
      "Despeje em taças",
      "Deixe esfriar",
      "Polvilhe açúcar e queime com ferro"
    ]
  },
  {
    id: 35,
    name: "Toucinho do Céu",
    description: "Doce de amêndoa com gemas e calda de açúcar",
    price: 28.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h",
    servings: 8,
    difficulty: "Médio",
    origin: "Convento",
    ingredients: [
      "12 gemas",
      "250g de açúcar",
      "150g de amêndoa moída",
      "100ml de água",
      "Casca de limão"
    ],
    instructions: [
      "Faça calda com açúcar e água",
      "Bata as gemas",
      "Adicione a calda às gemas",
      "Junte a amêndoa moída",
      "Despeje em forma caramelizada",
      "Asse em banho-maria a 180°C",
      "Deixe esfriar e desenforme"
    ]
  },
  {
    id: 36,
    name: "Bolo de Bolacha",
    description: "Bolo frio de bolacha maria com café",
    price: 20.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "30 min + refrigeração",
    servings: 8,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "2 pacotes de bolacha maria",
      "500ml de café forte",
      "200g de manteiga",
      "200g de açúcar",
      "3 ovos",
      "Chocolate em pó"
    ],
    instructions: [
      "Bata manteiga com açúcar",
      "Adicione ovos um a um",
      "Molhe bolachas no café",
      "Alterne camadas de bolacha e creme",
      "Termine com creme",
      "Polvilhe chocolate",
      "Leve ao frigorífico por 4 horas"
    ]
  },
  {
    id: 37,
    name: "Serradura",
    description: "Sobremesa cremosa com bolacha maria triturada",
    price: 22.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "20 min + refrigeração",
    servings: 6,
    difficulty: "Fácil",
    origin: "Macau/Portugal",
    ingredients: [
      "400ml de natas",
      "400g de leite condensado",
      "200g de bolacha maria"
    ],
    instructions: [
      "Bata as natas em chantilly",
      "Adicione leite condensado",
      "Triture as bolachas",
      "Alterne camadas de creme e bolacha",
      "Termine com bolacha",
      "Leve ao frigorífico por 3 horas",
      "Sirva gelado"
    ]
  },
  {
    id: 38,
    name: "Ovos Moles de Aveiro",
    description: "Doce conventual de gemas com hóstia",
    price: 32.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h",
    servings: 12,
    difficulty: "Difícil",
    origin: "Aveiro",
    ingredients: [
      "12 gemas",
      "300g de açúcar",
      "150ml de água",
      "Hóstias",
      "Casca de limão"
    ],
    instructions: [
      "Faça calda em ponto de pérola",
      "Bata as gemas",
      "Adicione a calda às gemas",
      "Cozinhe em banho-maria mexendo",
      "Deixe esfriar",
      "Recheie as hóstias",
      "Feche e sirva"
    ]
  },
  {
    id: 39,
    name: "Bolo Rei",
    description: "Bolo natalino com frutas cristalizadas e frutos secos",
    price: 38.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "2h + fermentação",
    servings: 10,
    difficulty: "Difícil",
    origin: "Portugal",
    ingredients: [
      "500g de farinha",
      "150g de açúcar",
      "100g de manteiga",
      "3 ovos",
      "Fermento",
      "Frutas cristalizadas",
      "Frutos secos",
      "Vinho do Porto"
    ],
    instructions: [
      "Faça massa com farinha, açúcar e fermento",
      "Adicione ovos e manteiga",
      "Sove bem e deixe fermentar",
      "Adicione frutas e frutos secos",
      "Forme coroa e deixe fermentar novamente",
      "Pincele com ovo e asse a 180°C",
      "Decore com frutas cristalizadas"
    ]
  },
  {
    id: 40,
    name: "Queijadas de Sintra",
    description: "Queijadas tradicionais com queijo fresco",
    price: 26.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "40 min",
    servings: 12,
    difficulty: "Médio",
    origin: "Sintra",
    ingredients: [
      "500g de queijo fresco",
      "250g de açúcar",
      "6 ovos",
      "50g de farinha",
      "Canela",
      "Massa folhada"
    ],
    instructions: [
      "Bata queijo com açúcar",
      "Adicione ovos um a um",
      "Junte farinha e canela",
      "Forre forminhas com massa",
      "Despeje o recheio",
      "Asse a 200°C por 20 minutos",
      "Deixe esfriar e sirva"
    ]
  },
  // PETISCOS E ENTRADAS (30 receitas)
  {
    id: 41,
    name: "Rissóis de Camarão",
    description: "Rissóis crocantes recheados com camarão",
    price: 35.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h 30min",
    servings: 20,
    difficulty: "Difícil",
    isPopular: true,
    origin: "Portugal",
    ingredients: [
      "300g de camarão",
      "Massa de rissol",
      "Bechamel",
      "Farinha",
      "Ovo",
      "Pan ralado",
      "Óleo para fritar"
    ],
    instructions: [
      "Prepare bechamel espesso",
      "Adicione camarão picado",
      "Deixe esfriar completamente",
      "Recheie a massa de rissol",
      "Passe em farinha, ovo e pan",
      "Frite em óleo quente",
      "Sirva quente"
    ]
  },
  {
    id: 42,
    name: "Croquetes de Carne",
    description: "Croquetes crocantes de carne moída",
    price: 28.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h",
    servings: 15,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "400g de carne moída",
      "Bechamel",
      "Cebola",
      "Alho",
      "Salsa",
      "Pan ralado",
      "Ovos"
    ],
    instructions: [
      "Refogue a carne com cebola",
      "Misture com bechamel",
      "Deixe esfriar",
      "Modele os croquetes",
      "Passe em ovo e pan",
      "Frite até dourar",
      "Sirva quente"
    ]
  },
  {
    id: 43,
    name: "Bolinhos de Bacalhau",
    description: "Bolinhos tradicionais de bacalhau fritos",
    price: 32.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h",
    servings: 20,
    difficulty: "Médio",
    isPopular: true,
    origin: "Portugal",
    ingredients: [
      "400g de bacalhau demolhado",
      "400g de batata",
      "2 ovos",
      "Cebola",
      "Salsa",
      "Alho",
      "Óleo para fritar"
    ],
    instructions: [
      "Cozinhe bacalhau e batatas",
      "Desfie o bacalhau",
      "Esmague as batatas",
      "Misture tudo com ovos e temperos",
      "Modele bolinhos com colher",
      "Frite em óleo quente",
      "Sirva quente"
    ]
  },
  {
    id: 44,
    name: "Chamuças",
    description: "Chamuças crocantes com recheio de carne",
    price: 26.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "1h",
    servings: 15,
    difficulty: "Médio",
    origin: "Influência Indiana",
    ingredients: [
      "Massa de chamuça",
      "300g de carne moída",
      "Cebola",
      "Caril",
      "Coentros",
      "Óleo"
    ],
    instructions: [
      "Refogue carne com cebola e caril",
      "Adicione coentros",
      "Deixe esfriar",
      "Recheie a massa",
      "Feche em triângulo",
      "Frite até dourar",
      "Sirva quente"
    ]
  },
  {
    id: 45,
    name: "Pastéis de Massa Tenra",
    description: "Pastéis folhados com recheio de carne",
    price: 24.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h 30min",
    servings: 12,
    difficulty: "Difícil",
    origin: "Portugal",
    ingredients: [
      "Massa folhada",
      "300g de carne moída",
      "Cebola",
      "Tomate",
      "Ovo para pincelar"
    ],
    instructions: [
      "Prepare recheio de carne",
      "Corte círculos de massa",
      "Recheie e feche",
      "Pincele com ovo",
      "Asse a 200°C por 20 minutos",
      "Sirva quente"
    ]
  },
  {
    id: 46,
    name: "Empadas de Galinha",
    description: "Empadas recheadas com galinha desfiada",
    price: 28.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h 30min",
    servings: 12,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "Massa quebrada",
      "300g de galinha desfiada",
      "Bechamel",
      "Cebola",
      "Ovo"
    ],
    instructions: [
      "Prepare recheio com galinha e bechamel",
      "Forre forminhas com massa",
      "Adicione recheio",
      "Cubra com massa",
      "Pincele com ovo",
      "Asse a 180°C por 30 minutos",
      "Sirva morno"
    ]
  },
  {
    id: 47,
    name: "Caracóis",
    description: "Caracóis cozidos com ervas aromáticas",
    price: 32.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "2h",
    servings: 4,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "1kg de caracóis",
      "Orégãos",
      "Alho",
      "Louro",
      "Sal grosso",
      "Piri-piri"
    ],
    instructions: [
      "Limpe bem os caracóis",
      "Cozinhe em água com sal e ervas",
      "Adicione alho e piri-piri",
      "Cozinhe por 1h30",
      "Sirva com palito",
      "Acompanhe com cerveja gelada"
    ]
  },
  {
    id: 48,
    name: "Moelas Guisadas",
    description: "Moelas de frango guisadas com vinho",
    price: 28.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de moelas",
      "Vinho branco",
      "Alho",
      "Louro",
      "Piri-piri",
      "Azeite"
    ],
    instructions: [
      "Limpe as moelas",
      "Refogue com alho",
      "Adicione vinho e louro",
      "Cozinhe em fogo baixo por 1h",
      "Tempere com piri-piri",
      "Sirva com pão"
    ]
  },
  {
    id: 49,
    name: "Pica-Pau",
    description: "Carne de vaca em cubos com molho picante",
    price: 35.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "30 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de carne de vaca",
      "Mostarda",
      "Cerveja",
      "Alho",
      "Piri-piri",
      "Pickles"
    ],
    instructions: [
      "Corte a carne em cubos",
      "Frite em azeite bem quente",
      "Adicione alho e mostarda",
      "Regue com cerveja",
      "Adicione piri-piri",
      "Sirva com pickles e pão"
    ]
  },
  {
    id: 50,
    name: "Presunto com Melão",
    description: "Entrada clássica de presunto com melão",
    price: 28.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "10 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "200g de presunto fatiado",
      "1 melão maduro"
    ],
    instructions: [
      "Corte o melão em fatias",
      "Retire as sementes",
      "Enrole presunto no melão",
      "Disponha em prato",
      "Sirva fresco"
    ]
  },
  {
    id: 51,
    name: "Queijo da Serra com Doce",
    description: "Queijo da Serra com doce de abóbora",
    price: 32.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "5 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Serra da Estrela",
    ingredients: [
      "Queijo da Serra",
      "Doce de abóbora",
      "Pão"
    ],
    instructions: [
      "Corte o queijo em fatias",
      "Sirva com doce de abóbora",
      "Acompanhe com pão",
      "Aprecie a combinação"
    ]
  },
  {
    id: 52,
    name: "Iscas com Elas",
    description: "Fígado de porco com batatas fritas",
    price: 32.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Lisboa",
    ingredients: [
      "500g de fígado de porco",
      "Vinho branco",
      "Alho",
      "Louro",
      "Banha",
      "Batatas"
    ],
    instructions: [
      "Marine o fígado em vinho com alho",
      "Frite as batatas",
      "Frite o fígado rapidamente",
      "Sirva com as batatas",
      "Regue com o molho da marinada"
    ]
  },
  {
    id: 53,
    name: "Salada de Polvo",
    description: "Salada fresca de polvo com coentros",
    price: 38.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1559847844-d9c4e5c7e4e7?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h",
    servings: 4,
    difficulty: "Médio",
    origin: "Costa Portuguesa",
    ingredients: [
      "1 polvo médio",
      "Cebola",
      "Pimento",
      "Coentros",
      "Azeite",
      "Vinagre"
    ],
    instructions: [
      "Cozinhe o polvo até ficar macio",
      "Corte em pedaços",
      "Adicione cebola e pimento picados",
      "Tempere com azeite e vinagre",
      "Adicione coentros",
      "Deixe marinar",
      "Sirva frio"
    ]
  },
  {
    id: 54,
    name: "Camarão à Guilho",
    description: "Camarão salteado com alho e piri-piri",
    price: 42.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "20 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Algarve",
    ingredients: [
      "500g de camarão",
      "6 dentes de alho",
      "Azeite",
      "Piri-piri",
      "Coentros",
      "Limão"
    ],
    instructions: [
      "Aqueça azeite com alho",
      "Adicione o camarão",
      "Saltear rapidamente",
      "Adicione piri-piri",
      "Finalize com coentros",
      "Sirva com limão e pão"
    ]
  },
  {
    id: 55,
    name: "Percebes",
    description: "Percebes cozidos ao vapor",
    price: 68.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "15 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Costa Portuguesa",
    ingredients: [
      "1kg de percebes",
      "Água do mar ou água com sal",
      "Louro"
    ],
    instructions: [
      "Ferva água com sal e louro",
      "Adicione os percebes",
      "Cozinhe por 2-3 minutos",
      "Escorra imediatamente",
      "Sirva quente",
      "Acompanhe com cerveja"
    ]
  },
  {
    id: 56,
    name: "Santola Recheada",
    description: "Santola gratinada com recheio cremoso",
    price: 58.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h",
    servings: 2,
    difficulty: "Difícil",
    origin: "Costa Portuguesa",
    ingredients: [
      "1 santola grande",
      "Maionese",
      "Mostarda",
      "Whisky",
      "Queijo ralado",
      "Pan ralado"
    ],
    instructions: [
      "Cozinhe a santola",
      "Retire a carne",
      "Misture com maionese, mostarda e whisky",
      "Recheie a casca",
      "Cubra com queijo e pan",
      "Gratine no forno",
      "Sirva quente"
    ]
  },
  {
    id: 57,
    name: "Chocos Fritos",
    description: "Chocos fritos crocantes",
    price: 35.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Setúbal",
    ingredients: [
      "500g de chocos",
      "Alho",
      "Limão",
      "Farinha",
      "Óleo para fritar"
    ],
    instructions: [
      "Limpe os chocos",
      "Marine com alho e limão",
      "Passe na farinha",
      "Frite em óleo quente",
      "Escorra bem",
      "Sirva com limão"
    ]
  },
  {
    id: 58,
    name: "Lulas Recheadas",
    description: "Lulas recheadas com presunto e arroz",
    price: 42.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "8 lulas médias",
      "Arroz",
      "Presunto",
      "Cebola",
      "Tomate",
      "Vinho branco"
    ],
    instructions: [
      "Limpe as lulas",
      "Prepare recheio com arroz e presunto",
      "Recheie as lulas",
      "Feche com palito",
      "Refogue em molho de tomate",
      "Adicione vinho branco",
      "Cozinhe por 40 minutos"
    ]
  },
  {
    id: 59,
    name: "Sardinhas Assadas",
    description: "Sardinhas assadas na brasa",
    price: 28.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "30 min",
    servings: 4,
    difficulty: "Fácil",
    isPopular: true,
    origin: "Portugal",
    ingredients: [
      "1kg de sardinhas frescas",
      "Sal grosso",
      "Pimento assado",
      "Pão",
      "Azeite"
    ],
    instructions: [
      "Limpe as sardinhas",
      "Tempere com sal grosso",
      "Asse na grelha",
      "Vire uma vez",
      "Sirva com pimento e pão",
      "Regue com azeite"
    ]
  },
  {
    id: 60,
    name: "Alheira com Grelos",
    description: "Alheira grelhada servida com grelos salteados",
    price: 32.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "30 min",
    servings: 2,
    difficulty: "Fácil",
    origin: "Trás-os-Montes",
    ingredients: [
      "2 alheiras",
      "300g de grelos",
      "Alho",
      "Azeite",
      "Batata"
    ],
    instructions: [
      "Grelhe as alheiras",
      "Cozinhe os grelos",
      "Refogue com alho",
      "Cozinhe batatas",
      "Sirva tudo junto"
    ]
  },
  {
    id: 61,
    name: "Morcela Assada",
    description: "Morcela assada com batata doce",
    price: 28.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "4 morcelas",
      "2 batatas doces",
      "Azeite"
    ],
    instructions: [
      "Asse as morcelas no forno",
      "Asse as batatas doces",
      "Sirva tudo junto",
      "Regue com azeite"
    ]
  },
  {
    id: 62,
    name: "Farinheira Frita",
    description: "Farinheira frita com ovo",
    price: 24.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "20 min",
    servings: 2,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "2 farinheiras",
      "2 ovos",
      "Batatas fritas",
      "Azeite"
    ],
    instructions: [
      "Frite a farinheira",
      "Frite os ovos",
      "Frite as batatas",
      "Sirva tudo junto"
    ]
  },
  {
    id: 63,
    name: "Azeitonas Temperadas",
    description: "Azeitonas marinadas com ervas",
    price: 18.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "10 min + marinada",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de azeitonas",
      "Alho",
      "Orégãos",
      "Azeite",
      "Limão"
    ],
    instructions: [
      "Esmague levemente as azeitonas",
      "Adicione alho picado",
      "Tempere com orégãos",
      "Regue com azeite",
      "Adicione casca de limão",
      "Deixe marinar 24h"
    ]
  },
  {
    id: 64,
    name: "Tremoços",
    description: "Tremoços temperados",
    price: 15.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.4,
    prepTime: "5 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "Tremoços em conserva",
      "Sal",
      "Orégãos"
    ],
    instructions: [
      "Escorra os tremoços",
      "Tempere com sal",
      "Adicione orégãos",
      "Sirva como petisco"
    ]
  },
  {
    id: 65,
    name: "Amendoins Torrados",
    description: "Amendoins torrados com sal",
    price: 12.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "20 min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de amendoins com casca",
      "Sal grosso"
    ],
    instructions: [
      "Lave os amendoins",
      "Coloque em assadeira",
      "Polvilhe sal",
      "Asse a 180°C por 15 minutos",
      "Deixe esfriar",
      "Sirva"
    ]
  },
  {
    id: 66,
    name: "Pão com Chouriço",
    description: "Pão recheado com chouriço assado",
    price: 22.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "30 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "1 pão rústico",
      "1 chouriço",
      "Azeite"
    ],
    instructions: [
      "Asse o chouriço",
      "Corte o pão ao meio",
      "Coloque o chouriço dentro",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 67,
    name: "Torresmos",
    description: "Torresmos crocantes de porco",
    price: 26.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "1h",
    servings: 6,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "500g de toucinho",
      "Sal grosso"
    ],
    instructions: [
      "Corte o toucinho em cubos",
      "Tempere com sal",
      "Frite em banha própria",
      "Cozinhe até ficar crocante",
      "Escorra",
      "Sirva quente"
    ]
  },
  {
    id: 68,
    name: "Orelha de Porco Frita",
    description: "Orelha de porco crocante",
    price: 28.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "2h",
    servings: 4,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "2 orelhas de porco",
      "Alho",
      "Louro",
      "Sal",
      "Óleo"
    ],
    instructions: [
      "Cozinhe as orelhas com alho e louro",
      "Deixe esfriar",
      "Corte em tiras",
      "Frite até ficar crocante",
      "Tempere com sal",
      "Sirva quente"
    ]
  },
  {
    id: 69,
    name: "Moelinhas Fritas",
    description: "Moelinhas de frango fritas",
    price: 26.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "1h",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de moelinhas",
      "Alho",
      "Vinho branco",
      "Farinha",
      "Óleo"
    ],
    instructions: [
      "Limpe as moelinhas",
      "Marine com alho e vinho",
      "Passe na farinha",
      "Frite até dourar",
      "Sirva quente"
    ]
  },
  {
    id: 70,
    name: "Salada de Ovas",
    description: "Salada cremosa de ovas de peixe",
    price: 32.90,
    category: "Petiscos",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "20 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "200g de ovas de peixe",
      "Maionese",
      "Cebola",
      "Limão",
      "Salsa"
    ],
    instructions: [
      "Cozinhe as ovas",
      "Desfie bem",
      "Misture com maionese",
      "Adicione cebola picada",
      "Tempere com limão",
      "Sirva com torradas"
    ]
  },
  // SOPAS ADICIONAIS (10 receitas)
  {
    id: 71,
    name: "Sopa de Legumes",
    description: "Sopa nutritiva com legumes variados",
    price: 20.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "Batata",
      "Cenoura",
      "Couve",
      "Feijão verde",
      "Cebola",
      "Azeite"
    ],
    instructions: [
      "Refogue a cebola",
      "Adicione os legumes cortados",
      "Cubra com água",
      "Cozinhe até ficar macio",
      "Triture parcialmente",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 72,
    name: "Sopa de Feijão",
    description: "Sopa cremosa de feijão vermelho",
    price: 22.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "1h 30min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "300g de feijão vermelho",
      "Cenoura",
      "Batata",
      "Cebola",
      "Azeite"
    ],
    instructions: [
      "Deixe o feijão de molho",
      "Cozinhe com legumes",
      "Triture parcialmente",
      "Tempere a gosto",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 73,
    name: "Sopa de Grão",
    description: "Sopa de grão-de-bico com espinafres",
    price: 24.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h 30min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "300g de grão-de-bico",
      "Espinafres",
      "Batata",
      "Cebola",
      "Azeite"
    ],
    instructions: [
      "Deixe o grão de molho",
      "Cozinhe com batata",
      "Adicione espinafres",
      "Triture parcialmente",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 74,
    name: "Sopa de Tomate",
    description: "Sopa cremosa de tomate com manjericão",
    price: 22.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "1kg de tomate maduro",
      "Cebola",
      "Alho",
      "Manjericão",
      "Natas",
      "Azeite"
    ],
    instructions: [
      "Refogue cebola e alho",
      "Adicione tomate picado",
      "Cozinhe por 20 minutos",
      "Triture tudo",
      "Adicione natas",
      "Finalize com manjericão",
      "Sirva quente"
    ]
  },
  {
    id: 75,
    name: "Sopa de Abóbora",
    description: "Sopa cremosa de abóbora com gengibre",
    price: 20.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "800g de abóbora",
      "Batata",
      "Cebola",
      "Gengibre",
      "Azeite"
    ],
    instructions: [
      "Refogue cebola",
      "Adicione abóbora e batata",
      "Adicione gengibre ralado",
      "Cozinhe até ficar macio",
      "Triture tudo",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 76,
    name: "Sopa de Agrião",
    description: "Sopa nutritiva de agrião",
    price: 22.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "30 min",
    servings: 4,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "2 molhos de agrião",
      "3 batatas",
      "Cebola",
      "Azeite"
    ],
    instructions: [
      "Refogue a cebola",
      "Adicione batatas cortadas",
      "Cozinhe até ficar macio",
      "Adicione o agrião",
      "Triture tudo",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 77,
    name: "Sopa de Nabiças",
    description: "Sopa tradicional de nabiças",
    price: 20.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "40 min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de nabiças",
      "Batatas",
      "Cebola",
      "Alho",
      "Azeite"
    ],
    instructions: [
      "Refogue cebola e alho",
      "Adicione batatas",
      "Cozinhe até ficar macio",
      "Adicione nabiças",
      "Triture parcialmente",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 78,
    name: "Sopa de Ervilhas",
    description: "Sopa cremosa de ervilhas com hortelã",
    price: 22.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de ervilhas",
      "Batata",
      "Cebola",
      "Hortelã",
      "Azeite"
    ],
    instructions: [
      "Refogue a cebola",
      "Adicione ervilhas e batata",
      "Cozinhe até ficar macio",
      "Triture tudo",
      "Adicione hortelã",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 79,
    name: "Sopa de Castanhas",
    description: "Sopa cremosa de castanhas",
    price: 26.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "50 min",
    servings: 6,
    difficulty: "Médio",
    origin: "Trás-os-Montes",
    ingredients: [
      "500g de castanhas",
      "Batata",
      "Cebola",
      "Natas",
      "Azeite"
    ],
    instructions: [
      "Cozinhe as castanhas",
      "Descasque",
      "Cozinhe com batata e cebola",
      "Triture tudo",
      "Adicione natas",
      "Regue com azeite",
      "Sirva quente"
    ]
  },
  {
    id: 80,
    name: "Sopa de Cogumelos",
    description: "Sopa cremosa de cogumelos",
    price: 28.90,
    category: "Sopas",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "400g de cogumelos",
      "Batata",
      "Cebola",
      "Alho",
      "Natas",
      "Azeite"
    ],
    instructions: [
      "Refogue cebola e alho",
      "Adicione cogumelos fatiados",
      "Adicione batata",
      "Cozinhe até ficar macio",
      "Triture parcialmente",
      "Adicione natas",
      "Sirva quente"
    ]
  },
  // SOBREMESAS ADICIONAIS (10 receitas)
  {
    id: 81,
    name: "Bolo de Chocolate",
    description: "Bolo húmido de chocolate",
    price: 24.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h",
    servings: 8,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "200g de chocolate",
      "200g de manteiga",
      "200g de açúcar",
      "4 ovos",
      "100g de farinha"
    ],
    instructions: [
      "Derreta chocolate com manteiga",
      "Bata ovos com açúcar",
      "Misture tudo",
      "Adicione farinha",
      "Asse a 180°C por 35 minutos",
      "Deixe esfriar",
      "Sirva"
    ]
  },
  {
    id: 82,
    name: "Mousse de Chocolate",
    description: "Mousse cremosa de chocolate",
    price: 22.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "30 min + refrigeração",
    servings: 6,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "200g de chocolate",
      "4 ovos",
      "50g de açúcar",
      "200ml de natas"
    ],
    instructions: [
      "Derreta o chocolate",
      "Separe claras e gemas",
      "Misture gemas ao chocolate",
      "Bata claras em neve",
      "Bata natas em chantilly",
      "Misture tudo delicadamente",
      "Leve ao frigorífico por 4 horas"
    ]
  },
  {
    id: 83,
    name: "Tigelada",
    description: "Doce de ovos assado em tigela",
    price: 20.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "50 min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Abrantes",
    ingredients: [
      "6 ovos",
      "500ml de leite",
      "150g de açúcar",
      "Farinha",
      "Canela"
    ],
    instructions: [
      "Bata ovos com açúcar",
      "Adicione leite",
      "Junte farinha",
      "Despeje em tigelas",
      "Asse a 180°C por 30 minutos",
      "Polvilhe canela",
      "Sirva morno"
    ]
  },
  {
    id: 84,
    name: "Aletria",
    description: "Doce de aletria com canela",
    price: 18.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 min",
    servings: 6,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "250g de aletria",
      "1L de leite",
      "150g de açúcar",
      "4 gemas",
      "Canela",
      "Casca de limão"
    ],
    instructions: [
      "Cozinhe aletria no leite",
      "Adicione açúcar e casca de limão",
      "Retire do fogo",
      "Adicione gemas batidas",
      "Mexa bem",
      "Despeje em travessa",
      "Polvilhe canela"
    ]
  },
  {
    id: 85,
    name: "Rabanadas",
    description: "Fatias de pão fritas com calda de açúcar",
    price: 20.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "40 min",
    servings: 8,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "1 pão de véspera",
      "500ml de leite",
      "4 ovos",
      "Açúcar",
      "Canela",
      "Óleo para fritar"
    ],
    instructions: [
      "Corte o pão em fatias",
      "Molhe no leite",
      "Passe no ovo batido",
      "Frite em óleo quente",
      "Escorra",
      "Passe em açúcar e canela",
      "Sirva"
    ]
  },
  {
    id: 86,
    name: "Filhós",
    description: "Filhós fritas tradicionais",
    price: 18.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h + fermentação",
    servings: 12,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "500g de farinha",
      "3 ovos",
      "Aguardente",
      "Fermento",
      "Açúcar",
      "Óleo para fritar"
    ],
    instructions: [
      "Faça massa com todos ingredientes",
      "Deixe fermentar 1 hora",
      "Estique a massa",
      "Corte em losangos",
      "Frite em óleo quente",
      "Polvilhe açúcar",
      "Sirva"
    ]
  },
  {
    id: 87,
    name: "Sonhos",
    description: "Bolinhos fritos com açúcar",
    price: 20.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "50 min",
    servings: 15,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "250ml de água",
      "100g de manteiga",
      "150g de farinha",
      "4 ovos",
      "Açúcar",
      "Canela"
    ],
    instructions: [
      "Ferva água com manteiga",
      "Adicione farinha de uma vez",
      "Mexa até desgrudar",
      "Adicione ovos um a um",
      "Frite colheradas em óleo",
      "Passe em açúcar e canela",
      "Sirva"
    ]
  },
  {
    id: 88,
    name: "Bolo de Mel",
    description: "Bolo tradicional da Madeira com mel",
    price: 28.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h 30min",
    servings: 10,
    difficulty: "Médio",
    origin: "Madeira",
    ingredients: [
      "500g de mel de cana",
      "500g de farinha",
      "4 ovos",
      "Especiarias",
      "Frutos secos",
      "Fermento"
    ],
    instructions: [
      "Aqueça o mel",
      "Misture com farinha e especiarias",
      "Adicione ovos",
      "Junte frutos secos",
      "Asse a 160°C por 1 hora",
      "Deixe esfriar",
      "Sirva em fatias"
    ]
  },
  {
    id: 89,
    name: "Pão de Ló",
    description: "Pão de ló fofo tradicional",
    price: 22.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "50 min",
    servings: 8,
    difficulty: "Médio",
    origin: "Ovar",
    ingredients: [
      "6 ovos",
      "200g de açúcar",
      "100g de farinha",
      "Casca de limão"
    ],
    instructions: [
      "Bata ovos com açúcar por 10 minutos",
      "Adicione farinha peneirada",
      "Adicione casca de limão ralada",
      "Despeje em forma forrada",
      "Asse a 180°C por 30 minutos",
      "Não abra o forno",
      "Deixe esfriar e desenforme"
    ]
  },
  {
    id: 90,
    name: "Bolo de Cenoura",
    description: "Bolo húmido de cenoura com cobertura",
    price: 24.90,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h",
    servings: 8,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "3 cenouras",
      "3 ovos",
      "200g de açúcar",
      "200g de farinha",
      "Óleo",
      "Fermento",
      "Chocolate para cobertura"
    ],
    instructions: [
      "Bata cenoura, ovos e óleo",
      "Adicione açúcar e farinha",
      "Adicione fermento",
      "Asse a 180°C por 40 minutos",
      "Prepare cobertura de chocolate",
      "Cubra o bolo",
      "Sirva"
    ]
  },
  // PRATOS PRINCIPAIS ADICIONAIS (20 receitas)
  {
    id: 91,
    name: "Cabrito Assado",
    description: "Cabrito assado no forno com batatas",
    price: 65.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "2h 30min",
    servings: 6,
    difficulty: "Médio",
    origin: "Beira Baixa",
    ingredients: [
      "1,5kg de cabrito",
      "Vinho branco",
      "Alho",
      "Banha",
      "Batatas",
      "Louro"
    ],
    instructions: [
      "Marine o cabrito com vinho e alho",
      "Coloque em assadeira com banha",
      "Adicione batatas",
      "Asse a 180°C por 2 horas",
      "Regue frequentemente",
      "Sirva quente"
    ]
  },
  {
    id: 92,
    name: "Vitela Assada",
    description: "Vitela assada com molho",
    price: 58.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "2h",
    servings: 6,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "1,5kg de vitela",
      "Vinho tinto",
      "Alho",
      "Louro",
      "Cenoura",
      "Cebola"
    ],
    instructions: [
      "Tempere a vitela",
      "Sele em panela",
      "Adicione vinho e legumes",
      "Cozinhe em fogo baixo por 1h30",
      "Retire a carne",
      "Reduza o molho",
      "Sirva fatiada com molho"
    ]
  },
  {
    id: 93,
    name: "Frango na Púcara",
    description: "Frango guisado em púcara de barro",
    price: 42.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Médio",
    origin: "Bairrada",
    ingredients: [
      "1 frango",
      "Vinho branco",
      "Presunto",
      "Chouriço",
      "Cebola",
      "Louro"
    ],
    instructions: [
      "Corte o frango em pedaços",
      "Coloque na púcara",
      "Adicione vinho e temperos",
      "Adicione presunto e chouriço",
      "Cozinhe em forno a 180°C por 1h",
      "Sirva na própria púcara"
    ]
  },
  {
    id: 94,
    name: "Coelho à Caçador",
    description: "Coelho guisado com vinho e ervas",
    price: 48.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "2h",
    servings: 4,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "1 coelho",
      "Vinho tinto",
      "Alho",
      "Louro",
      "Tomilho",
      "Bacon"
    ],
    instructions: [
      "Corte o coelho em pedaços",
      "Marine com vinho e ervas",
      "Refogue com bacon",
      "Adicione a marinada",
      "Cozinhe em fogo baixo por 1h30",
      "Sirva com batatas"
    ]
  },
  {
    id: 95,
    name: "Perdiz de Escabeche",
    description: "Perdiz marinada em escabeche",
    price: 55.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "2h + marinada",
    servings: 4,
    difficulty: "Difícil",
    origin: "Alentejo",
    ingredients: [
      "2 perdizes",
      "Vinagre",
      "Vinho branco",
      "Alho",
      "Louro",
      "Cenoura"
    ],
    instructions: [
      "Cozinhe as perdizes",
      "Prepare escabeche com vinagre e vinho",
      "Adicione legumes",
      "Coloque as perdizes no escabeche",
      "Deixe marinar 24h",
      "Sirva frio"
    ]
  },
  {
    id: 96,
    name: "Arroz de Pato à Antiga",
    description: "Arroz de pato tradicional com laranja",
    price: 52.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "2h 30min",
    servings: 6,
    difficulty: "Difícil",
    origin: "Braga",
    ingredients: [
      "1 pato",
      "500g de arroz",
      "Chouriço",
      "Laranja",
      "Vinho do Porto",
      "Presunto"
    ],
    instructions: [
      "Cozinhe o pato",
      "Desfie a carne",
      "Cozinhe arroz no caldo",
      "Misture pato e chouriço",
      "Adicione casca de laranja",
      "Cubra com presunto",
      "Gratine no forno"
    ]
  },
  {
    id: 97,
    name: "Bacalhau Espiritual",
    description: "Bacalhau gratinado com puré e natas",
    price: 48.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h 30min",
    servings: 6,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "600g de bacalhau",
      "Puré de batata",
      "Natas",
      "Cenoura",
      "Queijo",
      "Maionese"
    ],
    instructions: [
      "Cozinhe e desfie o bacalhau",
      "Prepare puré de batata",
      "Monte camadas em travessa",
      "Cubra com natas e maionese",
      "Polvilhe queijo",
      "Gratine no forno",
      "Sirva quente"
    ]
  },
  {
    id: 98,
    name: "Bacalhau à Zé do Pipo",
    description: "Bacalhau gratinado com puré e maionese",
    price: 52.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h 30min",
    servings: 6,
    difficulty: "Médio",
    origin: "Porto",
    ingredients: [
      "800g de bacalhau",
      "1kg de batatas",
      "Maionese",
      "Azeitonas",
      "Cebola",
      "Azeite"
    ],
    instructions: [
      "Cozinhe o bacalhau em lascas",
      "Prepare puré de batata",
      "Refogue cebola",
      "Monte em travessa",
      "Cubra com maionese",
      "Decore com azeitonas",
      "Gratine no forno"
    ]
  },
  {
    id: 99,
    name: "Arroz de Lingueirão",
    description: "Arroz cremoso com lingueirão",
    price: 55.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "50 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Costa Portuguesa",
    ingredients: [
      "500g de lingueirão",
      "400g de arroz",
      "Tomate",
      "Cebola",
      "Coentros",
      "Vinho branco"
    ],
    instructions: [
      "Limpe os lingueirões",
      "Refogue cebola e tomate",
      "Adicione lingueirão e vinho",
      "Adicione arroz e água",
      "Cozinhe por 18 minutos",
      "Finalize com coentros",
      "Sirva quente"
    ]
  },
  {
    id: 100,
    name: "Cataplana de Marisco",
    description: "Marisco cozido em cataplana",
    price: 68.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h",
    servings: 4,
    difficulty: "Médio",
    origin: "Algarve",
    ingredients: [
      "Amêijoas",
      "Camarão",
      "Lulas",
      "Tomate",
      "Pimento",
      "Coentros",
      "Vinho branco"
    ],
    instructions: [
      "Refogue legumes na cataplana",
      "Adicione mariscos",
      "Regue com vinho branco",
      "Feche a cataplana",
      "Cozinhe por 15 minutos",
      "Adicione coentros",
      "Sirva na cataplana"
    ]
  },
  {
    id: 101,
    name: "Açorda de Bacalhau",
    description: "Açorda com bacalhau e ovo escalfado",
    price: 38.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Alentejo",
    ingredients: [
      "400g de bacalhau",
      "Pão alentejano",
      "Alho",
      "Coentros",
      "Ovos",
      "Azeite"
    ],
    instructions: [
      "Cozinhe o bacalhau",
      "Esmague alho com coentros",
      "Adicione pão em pedaços",
      "Regue com caldo do bacalhau",
      "Adicione azeite",
      "Junte o bacalhau desfiado",
      "Sirva com ovo escalfado"
    ]
  },
  {
    id: 102,
    name: "Migas com Carne de Porco",
    description: "Migas alentejanas com carne de porco",
    price: 42.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h",
    servings: 4,
    difficulty: "Médio",
    origin: "Alentejo",
    ingredients: [
      "500g de carne de porco",
      "Pão alentejano",
      "Alho",
      "Coentros",
      "Azeite",
      "Sal"
    ],
    instructions: [
      "Tempere e frite a carne",
      "Demolhe o pão",
      "Refogue alho",
      "Adicione pão e coentros",
      "Mexa até formar migas",
      "Sirva com a carne",
      "Regue com azeite"
    ]
  },
  {
    id: 103,
    name: "Feijoada de Choco",
    description: "Feijoada com choco e feijão branco",
    price: 45.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Médio",
    origin: "Setúbal",
    ingredients: [
      "500g de choco",
      "300g de feijão branco",
      "Tomate",
      "Cebola",
      "Coentros",
      "Vinho tinto"
    ],
    instructions: [
      "Deixe o feijão de molho",
      "Limpe e corte o choco",
      "Refogue cebola e tomate",
      "Adicione choco e vinho",
      "Adicione feijão e água",
      "Cozinhe por 1 hora",
      "Finalize com coentros"
    ]
  },
  {
    id: 104,
    name: "Arroz de Sarrabulho",
    description: "Arroz com sangue de porco e carnes",
    price: 38.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "2h",
    servings: 6,
    difficulty: "Difícil",
    origin: "Minho",
    ingredients: [
      "Sangue de porco",
      "Carne de porco",
      "Chouriço",
      "Arroz",
      "Cominho",
      "Vinho tinto"
    ],
    instructions: [
      "Cozinhe as carnes",
      "Adicione sangue com vinagre",
      "Tempere com cominho",
      "Adicione vinho",
      "Adicione arroz",
      "Cozinhe até cremoso",
      "Sirva quente"
    ]
  },
  {
    id: 105,
    name: "Ensopado de Enguias",
    description: "Enguias guisadas com arroz",
    price: 52.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "1h 30min",
    servings: 4,
    difficulty: "Difícil",
    origin: "Aveiro",
    ingredients: [
      "1kg de enguias",
      "Tomate",
      "Cebola",
      "Coentros",
      "Vinho branco",
      "Arroz"
    ],
    instructions: [
      "Limpe as enguias",
      "Refogue cebola e tomate",
      "Adicione enguias",
      "Regue com vinho",
      "Cozinhe por 40 minutos",
      "Sirva com arroz branco",
      "Finalize com coentros"
    ]
  },
  {
    id: 106,
    name: "Caldeirada à Fragateira",
    description: "Caldeirada de peixe ao estilo da Figueira",
    price: 58.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "1h 30min",
    servings: 6,
    difficulty: "Médio",
    origin: "Figueira da Foz",
    ingredients: [
      "Peixe variado",
      "Batatas",
      "Tomate",
      "Pimento",
      "Cebola",
      "Vinho branco",
      "Coentros"
    ],
    instructions: [
      "Corte o peixe em postas",
      "Refogue legumes",
      "Monte camadas de peixe e legumes",
      "Regue com vinho",
      "Cozinhe em fogo baixo",
      "Não mexa, balance a panela",
      "Finalize com coentros"
    ]
  },
  {
    id: 107,
    name: "Arroz de Lampreia",
    description: "Arroz com lampreia à moda do Minho",
    price: 78.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "2h",
    servings: 4,
    difficulty: "Difícil",
    origin: "Minho",
    ingredients: [
      "1 lampreia",
      "Arroz",
      "Vinho tinto",
      "Cebola",
      "Alho",
      "Louro"
    ],
    instructions: [
      "Limpe a lampreia e guarde o sangue",
      "Corte em pedaços",
      "Refogue com cebola e alho",
      "Adicione vinho tinto",
      "Cozinhe por 1 hora",
      "Adicione arroz e sangue",
      "Cozinhe até cremoso"
    ]
  },
  {
    id: 108,
    name: "Bacalhau à Lagareiro",
    description: "Bacalhau assado com batatas a murro",
    price: 58.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "1h",
    servings: 4,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "4 postas de bacalhau",
      "1kg de batatas pequenas",
      "Alho",
      "Azeite abundante",
      "Sal grosso"
    ],
    instructions: [
      "Cozinhe o bacalhau",
      "Cozinhe batatas com pele",
      "Esmague as batatas",
      "Coloque tudo em assadeira",
      "Regue com azeite abundante",
      "Adicione alho laminado",
      "Asse a 200°C por 20 minutos"
    ]
  },
  {
    id: 109,
    name: "Arroz de Conquilhas",
    description: "Arroz cremoso com conquilhas",
    price: 48.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "45 min",
    servings: 4,
    difficulty: "Médio",
    origin: "Costa Portuguesa",
    ingredients: [
      "1kg de conquilhas",
      "400g de arroz",
      "Tomate",
      "Cebola",
      "Coentros",
      "Vinho branco"
    ],
    instructions: [
      "Deixe conquilhas em água com sal",
      "Refogue cebola e tomate",
      "Adicione conquilhas e vinho",
      "Adicione arroz e água",
      "Cozinhe por 18 minutos",
      "Finalize com coentros",
      "Sirva quente"
    ]
  },
  {
    id: 110,
    name: "Feijoada Transmontana",
    description: "Feijoada rica com carnes fumadas",
    price: 48.90,
    category: "Pratos Principais",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "2h 30min",
    servings: 8,
    difficulty: "Médio",
    origin: "Trás-os-Montes",
    ingredients: [
      "500g de feijão branco",
      "Costela fumada",
      "Chouriço",
      "Morcela",
      "Orelha de porco",
      "Couve",
      "Batata"
    ],
    instructions: [
      "Deixe feijão de molho",
      "Cozinhe com carnes fumadas",
      "Adicione batata e couve",
      "Cozinhe até tudo ficar macio",
      "Adicione enchidos no final",
      "Tempere a gosto",
      "Sirva bem quente"
    ]
  }
]

// 26 RECEITAS DE VINHOS CASEIROS PORTUGUESES
const homemadeWineRecipes: Recipe[] = [
  {
    id: 201,
    name: "Vinho Tinto Caseiro Tradicional",
    description: "Receita clássica de vinho tinto português feito em casa",
    price: 35.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "30 dias fermentação",
    servings: 20,
    difficulty: "Médio",
    isPopular: true,
    origin: "Portugal",
    ingredients: [
      "10kg de uvas tintas portuguesas",
      "2kg de açúcar",
      "Fermento vínico",
      "Metabissulfito de potássio",
      "Água mineral"
    ],
    instructions: [
      "Lave e esmague as uvas",
      "Adicione açúcar e fermento",
      "Fermente por 7-10 dias",
      "Transfira para garrafão",
      "Deixe fermentar por 21 dias",
      "Filtre e engarrafe",
      "Deixe envelhecer 3 meses"
    ]
  },
  {
    id: 202,
    name: "Vinho Verde Caseiro",
    description: "Vinho verde leve e refrescante para fazer em casa",
    price: 32.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "25 dias fermentação",
    servings: 15,
    difficulty: "Médio",
    isPopular: true,
    origin: "Minho",
    ingredients: [
      "8kg de uvas brancas",
      "1,5kg de açúcar",
      "Fermento para vinho verde",
      "Ácido cítrico",
      "Água filtrada"
    ],
    instructions: [
      "Selecione uvas verdes",
      "Esmague delicadamente",
      "Adicione fermento específico",
      "Fermente a temperatura baixa",
      "Transfira após 5 dias",
      "Complete fermentação",
      "Engarrafe jovem"
    ]
  },
  {
    id: 203,
    name: "Vinho do Porto Caseiro",
    description: "Versão caseira do famoso vinho do Porto",
    price: 48.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "60 dias + envelhecimento",
    servings: 12,
    difficulty: "Difícil",
    isPopular: true,
    origin: "Douro",
    ingredients: [
      "10kg de uvas do Douro",
      "3kg de açúcar",
      "1L de aguardente vínica",
      "Fermento vínico",
      "Tanino"
    ],
    instructions: [
      "Fermente uvas por 3 dias",
      "Adicione aguardente",
      "Pare a fermentação",
      "Deixe descansar 2 meses",
      "Filtre cuidadosamente",
      "Envelheça em garrafa",
      "Aguarde mínimo 1 ano"
    ]
  },
  {
    id: 204,
    name: "Vinho Branco Seco Caseiro",
    description: "Vinho branco seco aromático",
    price: 32.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "28 dias fermentação",
    servings: 18,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "9kg de uvas brancas",
      "1,8kg de açúcar",
      "Fermento para branco",
      "Ácido tartárico",
      "Enzimas pectolíticas"
    ],
    instructions: [
      "Esmague e prense as uvas",
      "Separe o mosto",
      "Adicione fermento",
      "Fermente a 18°C",
      "Transfira após fermentação",
      "Clarifique",
      "Engarrafe após 2 meses"
    ]
  },
  {
    id: 205,
    name: "Vinho Rosé Caseiro",
    description: "Vinho rosé fresco e frutado",
    price: 30.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "25 dias fermentação",
    servings: 15,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "8kg de uvas tintas",
      "1,6kg de açúcar",
      "Fermento vínico",
      "Ácido cítrico"
    ],
    instructions: [
      "Esmague as uvas",
      "Deixe macerar 12 horas",
      "Separe o mosto rosado",
      "Adicione fermento",
      "Fermente a 16°C",
      "Transfira e clarifique",
      "Engarrafe jovem"
    ]
  },
  {
    id: 206,
    name: "Vinho de Laranja",
    description: "Vinho aromático de laranja",
    price: 28.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "35 dias fermentação",
    servings: 12,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "3kg de laranjas",
      "2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Esprema as laranjas",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 21 dias",
      "Transfira e clarifique",
      "Engarrafe",
      "Aguarde 2 meses"
    ]
  },
  {
    id: 207,
    name: "Vinho de Morango",
    description: "Vinho doce de morango",
    price: 32.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "30 dias fermentação",
    servings: 10,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "3kg de morangos",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água mineral",
      "Ácido cítrico"
    ],
    instructions: [
      "Esmague os morangos",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 25 dias",
      "Filtre bem",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 208,
    name: "Vinho de Maçã",
    description: "Vinho suave de maçã",
    price: 28.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "32 dias fermentação",
    servings: 15,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "5kg de maçãs",
      "2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Canela"
    ],
    instructions: [
      "Esprema as maçãs",
      "Adicione água e açúcar",
      "Adicione fermento e canela",
      "Fermente por 28 dias",
      "Transfira e clarifique",
      "Engarrafe",
      "Aguarde 2 meses"
    ]
  },
  {
    id: 209,
    name: "Vinho de Amora",
    description: "Vinho tinto de amoras silvestres",
    price: 35.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "35 dias fermentação",
    servings: 12,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "4kg de amoras",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água mineral",
      "Tanino"
    ],
    instructions: [
      "Esmague as amoras",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 30 dias",
      "Filtre bem",
      "Adicione tanino",
      "Engarrafe e aguarde 4 meses"
    ]
  },
  {
    id: 210,
    name: "Vinho de Pêssego",
    description: "Vinho aromático de pêssego",
    price: 32.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1629828874514-944d8c5e8f3e?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "30 dias fermentação",
    servings: 12,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "4kg de pêssegos",
      "2,2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Descasque e esmague pêssegos",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 25 dias",
      "Filtre",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 211,
    name: "Vinho de Cereja",
    description: "Vinho doce de cereja",
    price: 38.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "35 dias fermentação",
    servings: 10,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "4kg de cerejas",
      "2,8kg de açúcar",
      "Fermento vínico",
      "Água mineral",
      "Ácido tartárico"
    ],
    instructions: [
      "Descaroce e esmague cerejas",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 30 dias",
      "Filtre cuidadosamente",
      "Engarrafe",
      "Aguarde 4 meses"
    ]
  },
  {
    id: 212,
    name: "Vinho de Framboesa",
    description: "Vinho delicado de framboesa",
    price: 35.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1577069861033-55d04cec4ef5?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "28 dias fermentação",
    servings: 10,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "3kg de framboesas",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Esmague framboesas delicadamente",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 24 dias",
      "Filtre com cuidado",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 213,
    name: "Vinho de Mel (Hidromel)",
    description: "Hidromel tradicional português",
    price: 42.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "45 dias fermentação",
    servings: 15,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "3kg de mel puro",
      "Fermento para hidromel",
      "Água mineral",
      "Nutriente de fermento",
      "Especiarias (opcional)"
    ],
    instructions: [
      "Dilua mel em água morna",
      "Adicione nutriente",
      "Adicione fermento",
      "Fermente por 40 dias",
      "Transfira e clarifique",
      "Engarrafe",
      "Aguarde 6 meses"
    ]
  },
  {
    id: 214,
    name: "Vinho de Figo",
    description: "Vinho doce de figo",
    price: 32.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "35 dias fermentação",
    servings: 12,
    difficulty: "Médio",
    origin: "Algarve",
    ingredients: [
      "4kg de figos maduros",
      "2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Esmague os figos",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 30 dias",
      "Filtre bem",
      "Engarrafe",
      "Aguarde 4 meses"
    ]
  },
  {
    id: 215,
    name: "Vinho de Pera",
    description: "Vinho suave de pera",
    price: 30.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "30 dias fermentação",
    servings: 12,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "5kg de peras maduras",
      "2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Esprema as peras",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 25 dias",
      "Transfira e clarifique",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 216,
    name: "Vinho de Marmelo",
    description: "Vinho aromático de marmelo",
    price: 35.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "35 dias fermentação",
    servings: 10,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "4kg de marmelos",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido tartárico"
    ],
    instructions: [
      "Cozinhe e esmague marmelos",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 30 dias",
      "Filtre bem",
      "Engarrafe",
      "Aguarde 4 meses"
    ]
  },
  {
    id: 217,
    name: "Vinho de Ameixa",
    description: "Vinho tinto de ameixa",
    price: 32.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1629828874514-944d8c5e8f3e?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "32 dias fermentação",
    servings: 12,
    difficulty: "Médio",
    origin: "Portugal",
    ingredients: [
      "4kg de ameixas",
      "2,2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Tanino"
    ],
    instructions: [
      "Descaroce e esmague ameixas",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 28 dias",
      "Adicione tanino",
      "Filtre e engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 218,
    name: "Vinho de Kiwi",
    description: "Vinho exótico de kiwi",
    price: 35.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "30 dias fermentação",
    servings: 10,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "3kg de kiwis",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Descasque e esmague kiwis",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 25 dias",
      "Filtre",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 219,
    name: "Vinho de Banana",
    description: "Vinho tropical de banana",
    price: 28.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "28 dias fermentação",
    servings: 12,
    difficulty: "Fácil",
    origin: "Madeira",
    ingredients: [
      "3kg de bananas maduras",
      "2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Esmague as bananas",
      "Adicione água fervente",
      "Adicione açúcar",
      "Deixe esfriar e adicione fermento",
      "Fermente por 24 dias",
      "Filtre bem",
      "Engarrafe e aguarde 2 meses"
    ]
  },
  {
    id: 220,
    name: "Vinho de Gengibre",
    description: "Vinho picante de gengibre",
    price: 30.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "25 dias fermentação",
    servings: 10,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "500g de gengibre fresco",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água",
      "Limão"
    ],
    instructions: [
      "Rale o gengibre",
      "Ferva com água",
      "Adicione açúcar e limão",
      "Deixe esfriar e adicione fermento",
      "Fermente por 21 dias",
      "Filtre",
      "Engarrafe e aguarde 2 meses"
    ]
  },
  {
    id: 221,
    name: "Vinho de Ananás",
    description: "Vinho tropical de ananás",
    price: 35.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=300&fit=crop",
    rating: 4.8,
    prepTime: "30 dias fermentação",
    servings: 12,
    difficulty: "Fácil",
    origin: "Açores",
    ingredients: [
      "3kg de ananás",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Descasque e esmague ananás",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 26 dias",
      "Filtre bem",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 222,
    name: "Vinho de Maracujá",
    description: "Vinho aromático de maracujá",
    price: 38.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=400&h=300&fit=crop",
    rating: 4.9,
    prepTime: "28 dias fermentação",
    servings: 10,
    difficulty: "Médio",
    origin: "Madeira",
    ingredients: [
      "2kg de polpa de maracujá",
      "2,8kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Extraia polpa do maracujá",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 24 dias",
      "Filtre cuidadosamente",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 223,
    name: "Vinho de Groselha",
    description: "Vinho ácido de groselha",
    price: 32.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1577069861033-55d04cec4ef5?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "30 dias fermentação",
    servings: 10,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "3kg de groselhas",
      "2,5kg de açúcar",
      "Fermento vínico",
      "Água",
      "Ácido cítrico"
    ],
    instructions: [
      "Esmague as groselhas",
      "Adicione água e açúcar",
      "Adicione fermento",
      "Fermente por 26 dias",
      "Filtre",
      "Engarrafe",
      "Aguarde 3 meses"
    ]
  },
  {
    id: 224,
    name: "Vinho de Sabugueiro",
    description: "Vinho tradicional de flores de sabugueiro",
    price: 28.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400&h=300&fit=crop",
    rating: 4.6,
    prepTime: "25 dias fermentação",
    servings: 12,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "20 umbelas de flores de sabugueiro",
      "2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Limão"
    ],
    instructions: [
      "Ferva água com açúcar",
      "Adicione flores e limão",
      "Deixe esfriar",
      "Adicione fermento",
      "Fermente por 21 dias",
      "Filtre",
      "Engarrafe e aguarde 2 meses"
    ]
  },
  {
    id: 225,
    name: "Vinho de Dente-de-Leão",
    description: "Vinho campestre de dente-de-leão",
    price: 25.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400&h=300&fit=crop",
    rating: 4.5,
    prepTime: "28 dias fermentação",
    servings: 10,
    difficulty: "Fácil",
    origin: "Portugal",
    ingredients: [
      "2L de flores de dente-de-leão",
      "2kg de açúcar",
      "Fermento vínico",
      "Água",
      "Laranja e limão"
    ],
    instructions: [
      "Ferva água com açúcar",
      "Adicione flores e cascas cítricas",
      "Deixe esfriar",
      "Adicione fermento",
      "Fermente por 24 dias",
      "Filtre",
      "Engarrafe e aguarde 3 meses"
    ]
  },
  {
    id: 226,
    name: "Vinho de Arroz (Sake Português)",
    description: "Versão portuguesa do sake",
    price: 38.90,
    category: "Vinhos Caseiros",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=400&h=300&fit=crop",
    rating: 4.7,
    prepTime: "40 dias fermentação",
    servings: 8,
    difficulty: "Difícil",
    origin: "Portugal",
    ingredients: [
      "2kg de arroz glutinoso",
      "Koji (fermento de arroz)",
      "Fermento vínico",
      "Água mineral"
    ],
    instructions: [
      "Cozinhe o arroz",
      "Deixe esfriar",
      "Adicione koji",
      "Adicione água e fermento",
      "Fermente por 35 dias",
      "Filtre múltiplas vezes",
      "Engarrafe e aguarde 2 meses"
    ]
  }
]

// Combinar todas as receitas
const allRecipes = [...portugueseRecipes, ...homemadeWineRecipes]

const categories = ["Todos", "Pratos Principais", "Sopas", "Petiscos", "Sobremesas", "Vinhos Caseiros"]

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<number[]>([])
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [showOwnerInfo, setShowOwnerInfo] = useState(false)
  const [isEditingOwnerInfo, setIsEditingOwnerInfo] = useState(false)
  const [purchasedRecipes, setPurchasedRecipes] = useState<number[]>([])
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  
  // Estado editável para informações do chef
  const [ownerInfo, setOwnerInfo] = useState<OwnerInfo>({
    name: "Seu Nome Completo",
    email: "seu.email@exemplo.com",
    phone: "+351 XXX XXX XXX",
    pix: "seu.email@pix.com",
    iban: "PT50 XXXX XXXX XXXX XXXX XXXX X",
    mbway: "+351 XXX XXX XXX"
  })

  // Carregar receitas compradas do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('purchasedRecipes')
    if (saved) {
      setPurchasedRecipes(JSON.parse(saved))
    }
    
    const savedOwnerInfo = localStorage.getItem('ownerInfo')
    if (savedOwnerInfo) {
      setOwnerInfo(JSON.parse(savedOwnerInfo))
    }
  }, [])

  const filteredRecipes = allRecipes.filter(recipe => {
    const matchesCategory = selectedCategory === "Todos" || recipe.category === selectedCategory
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = (id: number) => {
    setCart([...cart, id])
  }

  const handleSaveOwnerInfo = () => {
    setIsEditingOwnerInfo(false)
    localStorage.setItem('ownerInfo', JSON.stringify(ownerInfo))
  }

  const handleCancelEdit = () => {
    setIsEditingOwnerInfo(false)
    const saved = localStorage.getItem('ownerInfo')
    if (saved) {
      setOwnerInfo(JSON.parse(saved))
    }
  }

  const handlePurchaseRecipe = (recipeId: number) => {
    const newPurchased = [...purchasedRecipes, recipeId]
    setPurchasedRecipes(newPurchased)
    localStorage.setItem('purchasedRecipes', JSON.stringify(newPurchased))
    setShowPaymentModal(false)
  }

  const isRecipePurchased = (recipeId: number) => {
    return purchasedRecipes.includes(recipeId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-red-50 to-yellow-50 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-green-200 dark:border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-600 to-red-600 flex items-center justify-center shadow-lg">
                <span className="text-2xl">🇵🇹</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-red-700 bg-clip-text text-transparent">
                  Sabores de Portugal
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">110 Receitas + 26 Vinhos Caseiros</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => setShowOwnerInfo(true)}
                className="hover:bg-green-50 dark:hover:bg-green-950"
              >
                <User className="w-4 h-4" />
              </Button>
              <Button className="relative bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 gap-2 shadow-lg">
                <ShoppingCart className="w-4 h-4" />
                {cart.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-yellow-500 text-white px-2 py-0.5">
                    {cart.length}
                  </Badge>
                )}
                <span className="hidden sm:inline">Carrinho</span>
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Buscar receitas portuguesas e vinhos caseiros..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-green-700 via-red-700 to-yellow-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <ChefHat className="w-16 h-16 mx-auto mb-4 animate-bounce" />
            <h2 className="text-4xl font-bold mb-4">136 Receitas Portuguesas Autênticas</h2>
            <p className="text-lg text-white/90 mb-6">
              Descubra 110 receitas tradicionais de Portugal e aprenda a fazer 26 vinhos caseiros portugueses.
              Cada receita conta uma história da rica gastronomia portuguesa. 🍷🥘
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <BookOpen className="w-4 h-4" />
                <span>110 Receitas Completas</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <Wine className="w-4 h-4" />
                <span>26 Receitas de Vinhos</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <Lock className="w-4 h-4" />
                <span>Pagamento para Acesso</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Wines Section */}
      <section className="container mx-auto px-4 py-8 bg-gradient-to-r from-purple-50 to-red-50 dark:from-purple-950 dark:to-red-950 -mt-6 rounded-3xl shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Wine className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Melhores Vinhos Portugueses
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topWines.map((wine) => (
            <Card key={wine.id} className="p-4 hover:shadow-lg transition-all cursor-pointer bg-white dark:bg-slate-800">
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={wine.image} alt={wine.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 line-clamp-1 mb-1">
                    {wine.name}
                  </h3>
                  <Badge variant="outline" className="mb-2 text-xs">{wine.region}</Badge>
                  <div className="flex items-center justify-between">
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

      {/* Categories */}
      <div className="sticky top-[140px] sm:top-[132px] z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 shadow-lg"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Recipes Grid */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {selectedCategory === "Todos" ? "Todas as Receitas" : selectedCategory}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            {filteredRecipes.length} {filteredRecipes.length === 1 ? "receita disponível" : "receitas disponíveis"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {recipe.isPopular && (
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow-lg">
                    ⭐ Popular
                  </Badge>
                )}
                {isRecipePurchased(recipe.id) && (
                  <Badge className="absolute top-3 right-3 bg-green-600 text-white border-0 shadow-lg">
                    <Check className="w-3 h-3 mr-1" />
                    Comprada
                  </Badge>
                )}
                {!isRecipePurchased(recipe.id) && (
                  <Badge className="absolute top-3 right-3 bg-slate-600 text-white border-0 shadow-lg">
                    <Lock className="w-3 h-3 mr-1" />
                    Bloqueada
                  </Badge>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {recipe.name}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-500 ml-2">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">{recipe.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                  {recipe.description}
                </p>

                <div className="flex items-center gap-2 mb-4 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="w-4 h-4" />
                  <span>{recipe.prepTime}</span>
                  <Badge variant="outline" className="ml-auto">
                    {recipe.difficulty}
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedRecipe(recipe)}
                    className="flex-1 gap-2 hover:bg-green-50 dark:hover:bg-green-950"
                  >
                    <BookOpen className="w-4 h-4" />
                    {isRecipePurchased(recipe.id) ? "Ver Receita" : "Preview"}
                  </Button>
                  <Button
                    onClick={() => {
                      if (isRecipePurchased(recipe.id)) {
                        setSelectedRecipe(recipe)
                      } else {
                        setSelectedRecipe(recipe)
                        setShowPaymentModal(true)
                      }
                    }}
                    className="bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 shadow-lg"
                  >
                    R$ {recipe.price.toFixed(2)}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Nenhuma receita encontrada
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Tente buscar por outro termo ou categoria
            </p>
          </div>
        )}
      </main>

      {/* Owner Info Modal */}
      <Dialog open={showOwnerInfo} onOpenChange={setShowOwnerInfo}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="w-6 h-6 text-green-600" />
                Informações do Chef
              </div>
              {!isEditingOwnerInfo && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditingOwnerInfo(true)}
                  className="gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                >
                  <Edit2 className="w-4 h-4" />
                  Editar
                </Button>
              )}
            </DialogTitle>
            <DialogDescription>
              {isEditingOwnerInfo 
                ? "Edite suas informações de contato e pagamento"
                : "Adquira receitas exclusivas e apoie o trabalho do chef"
              }
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {isEditingOwnerInfo ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold">Nome Completo</Label>
                  <Input
                    id="name"
                    value={ownerInfo.name}
                    onChange={(e) => setOwnerInfo({...ownerInfo, name: e.target.value})}
                    placeholder="Seu nome completo"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={ownerInfo.email}
                    onChange={(e) => setOwnerInfo({...ownerInfo, email: e.target.value})}
                    placeholder="seu.email@exemplo.com"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-semibold">Telefone / WhatsApp</Label>
                  <Input
                    id="phone"
                    value={ownerInfo.phone}
                    onChange={(e) => setOwnerInfo({...ownerInfo, phone: e.target.value})}
                    placeholder="+351 XXX XXX XXX"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pix" className="text-sm font-semibold">PIX</Label>
                  <Input
                    id="pix"
                    value={ownerInfo.pix}
                    onChange={(e) => setOwnerInfo({...ownerInfo, pix: e.target.value})}
                    placeholder="Chave PIX (email, telefone ou aleatória)"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="iban" className="text-sm font-semibold flex items-center gap-2">
                    <span>⭐ IBAN (Transferência Bancária)</span>
                  </Label>
                  <Input
                    id="iban"
                    value={ownerInfo.iban}
                    onChange={(e) => setOwnerInfo({...ownerInfo, iban: e.target.value})}
                    placeholder="PT50 XXXX XXXX XXXX XXXX XXXX X"
                    className="h-11 font-mono"
                    maxLength={29}
                  />
                  <p className="text-xs text-slate-500">
                    Formato: PT50 seguido de 23 dígitos (total 27 caracteres)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mbway" className="text-sm font-semibold">MB WAY</Label>
                  <Input
                    id="mbway"
                    value={ownerInfo.mbway}
                    onChange={(e) => setOwnerInfo({...ownerInfo, mbway: e.target.value})}
                    placeholder="+351 XXX XXX XXX"
                    className="h-11"
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    onClick={handleSaveOwnerInfo}
                    className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Salvar Alterações
                  </Button>
                  <Button
                    onClick={handleCancelEdit}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-green-50 to-red-50 dark:from-green-950 dark:to-red-950 p-4 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-600 to-red-600 flex items-center justify-center text-white text-2xl font-bold">
                    {ownerInfo.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{ownerInfo.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Chef & Criador de Conteúdo</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-lg">
                    <Mail className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-600 dark:text-slate-400">Email</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{ownerInfo.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-lg">
                    <Phone className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-600 dark:text-slate-400">Telefone / WhatsApp</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{ownerInfo.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-lg">
                    <CreditCard className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-600 dark:text-slate-400">PIX</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{ownerInfo.pix}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 p-4 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                    <CreditCard className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">⭐ IBAN (Transferência Bancária)</p>
                      <p className="text-sm font-mono font-bold text-slate-900 dark:text-slate-100 break-all">{ownerInfo.iban}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Para transferências internacionais</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-lg">
                    <Phone className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-600 dark:text-slate-400">MB WAY</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{ownerInfo.mbway}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!isEditingOwnerInfo && (
              <div className="bg-yellow-50 dark:bg-yellow-950 p-4 rounded-xl border border-yellow-200 dark:border-yellow-800">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  💡 <strong>Como funciona:</strong> Ao comprar uma receita, você receberá acesso completo aos ingredientes, 
                  modo de preparo detalhado e dicas exclusivas do chef. Pagamento via PIX, transferência bancária (IBAN) ou MB WAY.
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Payment Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <Lock className="w-6 h-6 text-yellow-600" />
              Desbloquear Receita
            </DialogTitle>
            <DialogDescription>
              Faça o pagamento para ter acesso completo à receita
            </DialogDescription>
          </DialogHeader>

          {selectedRecipe && (
            <div className="space-y-4 mt-4">
              <div className="bg-gradient-to-r from-green-50 to-red-50 dark:from-green-950 dark:to-red-950 p-4 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <img src={selectedRecipe.image} alt={selectedRecipe.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">{selectedRecipe.name}</h3>
                    <p className="text-2xl font-bold text-green-600">R$ {selectedRecipe.price.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
                <h4 className="font-bold text-blue-900 dark:text-blue-100 mb-3 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Formas de Pagamento
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-2 rounded">
                    <span className="text-slate-600 dark:text-slate-400">PIX:</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{ownerInfo.pix}</span>
                  </div>
                  <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-2 rounded">
                    <span className="text-slate-600 dark:text-slate-400">IBAN:</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 text-xs">{ownerInfo.iban}</span>
                  </div>
                  <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-2 rounded">
                    <span className="text-slate-600 dark:text-slate-400">MB WAY:</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{ownerInfo.mbway}</span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-950 p-4 rounded-xl border border-yellow-200 dark:border-yellow-800">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  ⚠️ <strong>Importante:</strong> Após realizar o pagamento, clique no botão abaixo para confirmar e desbloquear a receita. 
                  Em caso de dúvidas, entre em contato: {ownerInfo.email}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    if (selectedRecipe) {
                      handlePurchaseRecipe(selectedRecipe.id)
                    }
                  }}
                  className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 gap-2"
                >
                  <Check className="w-4 h-4" />
                  Confirmar Pagamento
                </Button>
                <Button
                  onClick={() => setShowPaymentModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Recipe Detail Modal */}
      <Dialog open={!!selectedRecipe && !showPaymentModal} onOpenChange={() => setSelectedRecipe(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedRecipe && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                  {selectedRecipe.name}
                  <Badge className="bg-green-600">{selectedRecipe.origin}</Badge>
                  {isRecipePurchased(selectedRecipe.id) && (
                    <Badge className="bg-blue-600">
                      <Check className="w-3 h-3 mr-1" />
                      Desbloqueada
                    </Badge>
                  )}
                </DialogTitle>
                <DialogDescription className="text-base">
                  {selectedRecipe.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                <img
                  src={selectedRecipe.image}
                  alt={selectedRecipe.name}
                  className="w-full h-64 object-cover rounded-xl"
                />

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg">
                    <Clock className="w-5 h-5 mx-auto mb-1 text-green-600" />
                    <p className="text-sm font-semibold">{selectedRecipe.prepTime}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Tempo</p>
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg">
                    <ChefHat className="w-5 h-5 mx-auto mb-1 text-red-600" />
                    <p className="text-sm font-semibold">{selectedRecipe.servings} {selectedRecipe.category === "Vinhos Caseiros" ? "litros" : "pessoas"}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{selectedRecipe.category === "Vinhos Caseiros" ? "Rendimento" : "Porções"}</p>
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg">
                    <Star className="w-5 h-5 mx-auto mb-1 text-yellow-500 fill-current" />
                    <p className="text-sm font-semibold">{selectedRecipe.difficulty}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Dificuldade</p>
                  </div>
                </div>

                {isRecipePurchased(selectedRecipe.id) ? (
                  <>
                    <div>
                      <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                        <span>📝</span> Ingredientes
                      </h3>
                      <ul className="space-y-2">
                        {selectedRecipe.ingredients.map((ingredient, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-green-600 mt-1">✓</span>
                            <span className="text-slate-700 dark:text-slate-300">{ingredient}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                        <span>👨‍🍳</span> Modo de Preparo
                      </h3>
                      <ol className="space-y-3">
                        {selectedRecipe.instructions.map((instruction, index) => (
                          <li key={index} className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-green-600 to-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </span>
                            <span className="text-slate-700 dark:text-slate-300 pt-0.5">{instruction}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="bg-green-50 dark:bg-green-950 p-4 rounded-xl border border-green-200 dark:border-green-800">
                      <p className="text-sm text-green-800 dark:text-green-200 flex items-center gap-2">
                        <Check className="w-5 h-5" />
                        <strong>Receita Desbloqueada!</strong> Você tem acesso completo a todos os detalhes desta receita.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="bg-gradient-to-r from-yellow-50 to-red-50 dark:from-yellow-950 dark:to-red-950 p-8 rounded-xl border-2 border-yellow-300 dark:border-yellow-700 text-center">
                    <Lock className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      Conteúdo Bloqueado
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                      Para ver os ingredientes completos e o modo de preparo detalhado, você precisa adquirir esta receita.
                    </p>
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg mb-6">
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Você terá acesso a:</p>
                      <ul className="text-left space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Lista completa de ingredientes</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Modo de preparo passo a passo</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Dicas exclusivas do chef</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Acesso vitalício à receita</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <span className="text-3xl font-bold text-green-600">
                        R$ {selectedRecipe.price.toFixed(2)}
                      </span>
                    </div>
                    <Button
                      onClick={() => setShowPaymentModal(true)}
                      className="w-full bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 shadow-lg gap-2"
                      size="lg"
                    >
                      <Lock className="w-5 h-5" />
                      Desbloquear Receita Agora
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-600 dark:text-slate-400">
            <p className="font-semibold mb-2">🇵🇹 Sabores de Portugal - 110 Receitas + 26 Vinhos Caseiros</p>
            <p className="text-sm mb-2">Preservando a tradição culinária portuguesa com receitas completas e detalhadas</p>
            <p className="text-xs text-slate-500">Chef {ownerInfo.name} • {ownerInfo.email} • {ownerInfo.phone}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
