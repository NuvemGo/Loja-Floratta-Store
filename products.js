// Objetivo: dados compartilhados do catálogo da home e de categoria.html.
// Integração: publica florattaCategories e florattaProducts no escopo window, consumidos pelas duas páginas.
// Edição: [EDITAR COM SEGURANÇA] títulos, descrições, preços, imagens, tags e featured; preservar IDs e chaves de categoria.

// [EDITÁVEL]: textos e imagens do cabeçalho de cada categoria; as chaves correspondem ao parâmetro categoria da URL.
window.florattaCategories = {
  novidades: {
    title: "Novidades",
    description: "Conheça os destaques da Floratta e encontre sua próxima peça favorita.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85"
  },
  vestidos: {
    title: "Vestidos",
    description: "Peças para acompanhar você dos momentos especiais aos dias mais leves.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&q=85"
  },
  blusas: {
    title: "Blusas",
    description: "Modelos versáteis para criar combinações que têm tudo a ver com você.",
    image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=1400&q=85"
  },
  conjuntos: {
    title: "Conjuntos",
    description: "Looks coordenados que deixam o seu dia a dia ainda mais especial.",
    image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=1400&q=85"
  },
  calcas: {
    title: "Calças",
    description: "Cortes e caimentos para compor produções cheias de personalidade.",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=85"
  }
};

// [EDITÁVEL]: catálogo demonstrativo. Os IDs relacionam o item ao carrinho; category deve existir em florattaCategories.
window.florattaProducts = [
  { id: "vestido-midi", name: "Vestido Midi Floratta", description: "Modelagem midi elegante com caimento leve e confortável.", category: "vestidos", price: 189.90, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80", tag: "Favorito", featured: true },
  { id: "vestido-longo", name: "Vestido Longo Elegance", description: "Visual sofisticado com tecido fluido e toque feminino.", category: "vestidos", price: 219.90, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=80", tag: "Novidade" },
  { id: "vestido-fluido", name: "Vestido Fluido Delicado", description: "Peça versátil com movimento leve para todas as ocasiões.", category: "vestidos", price: 199.90, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80", tag: "Versátil" },
  { id: "blusa-linho", name: "Blusa Leve em Linho", description: "Tecido leve, caimento solto e acabamento elegante.", category: "blusas", price: 129.90, image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=700&q=80", tag: "Novidade", featured: true },
  { id: "camisa-classica", name: "Camisa Clássica Floratta", description: "Camisa atemporal com corte alinhado para compor diversos looks.", category: "blusas", price: 149.90, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80", tag: "Essencial" },
  { id: "blusa-textura", name: "Blusa Textura Suave", description: "Textura delicada e modelagem confortável para o dia a dia.", category: "blusas", price: 119.90, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=700&q=80", tag: "Favorito" },
  { id: "conjunto-alfaiataria", name: "Conjunto Essencial", description: "Conjunto moderno com caimento estruturado e fácil combinação.", category: "conjuntos", price: 229.90, image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=700&q=80", tag: "Edição especial", featured: true },
  { id: "conjunto-linho", name: "Conjunto Leve de Linho", description: "Conforto natural e visual sofisticado em uma composição leve.", category: "conjuntos", price: 249.90, image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=700&q=80", tag: "Novidade" },
  { id: "conjunto-urbano", name: "Conjunto Urbano", description: "Peças versáteis para produções práticas e cheias de estilo.", category: "conjuntos", price: 219.90, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80", tag: "Versátil" },
  { id: "jeans-reto", name: "Jeans Reto Clássico", description: "Modelagem reta tradicional que valoriza o look do dia a dia.", category: "calcas", price: 179.90, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80", tag: "Versátil", featured: true },
  { id: "calca-pantalona", name: "Calça Pantalona Elegance", description: "Cós confortável e pernas amplas para uma silhueta elegante.", category: "calcas", price: 189.90, image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=700&q=80", tag: "Novidade" },
  { id: "calca-alfaiataria", name: "Calça de Alfaiataria", description: "Corte preciso e acabamento refinado para ocasiões especiais.", category: "calcas", price: 199.90, image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=700&q=80", tag: "Essencial" }
];
