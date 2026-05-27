import {
  Bath,
  Bone,
  Cat,
  CheckCircle2,
  Clock,
  Dog,
  HeartHandshake,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  PawPrint,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Star,
} from 'lucide-react';

export const whatsappLink = 'https://wa.me/5511999999999';

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
];

export const services = [
  {
    icon: Bath,
    name: 'Banho completo',
    description: 'Higiene cuidadosa com shampoo adequado, secagem segura e perfume pet.',
    price: 'A partir de R$ 59',
  },
  {
    icon: Scissors,
    name: 'Tosa higiênica',
    description: 'Mais conforto no dia a dia com acabamento delicado nas áreas essenciais.',
    price: 'A partir de R$ 45',
  },
  {
    icon: Sparkles,
    name: 'Tosa na tesoura',
    description: 'Acabamento personalizado para valorizar o estilo e o porte do seu pet.',
    price: 'A partir de R$ 89',
  },
  {
    icon: PawPrint,
    name: 'Hidratação de pelos',
    description: 'Tratamento para deixar a pelagem mais macia, brilhante e fácil de pentear.',
    price: 'A partir de R$ 39',
  },
  {
    icon: CheckCircle2,
    name: 'Corte de unhas',
    description: 'Procedimento rápido e cuidadoso para caminhar, brincar e descansar melhor.',
    price: 'A partir de R$ 25',
  },
  {
    icon: Stethoscope,
    name: 'Veterinário parceiro',
    description: 'Encaminhamento para consultas preventivas com atendimento parceiro.',
    price: 'Sob consulta',
  },
];

export const benefits = [
  { icon: HeartHandshake, title: 'Atendimento com carinho' },
  { icon: ShieldCheck, title: 'Profissionais capacitados' },
  { icon: Home, title: 'Ambiente limpo e seguro' },
  { icon: PackageCheck, title: 'Produtos de qualidade' },
  { icon: MessageCircle, title: 'Agendamento rápido pelo WhatsApp' },
  { icon: Dog, title: 'Cuidado especial para cães e gatos' },
];

export const products = [
  {
    icon: ShoppingBag,
    name: 'Rações selecionadas',
    description: 'Opções para diferentes portes, idades e necessidades nutricionais.',
  },
  {
    icon: Bone,
    name: 'Brinquedos para pets',
    description: 'Itens para gastar energia, estimular a mente e deixar a rotina mais leve.',
  },
  {
    icon: PawPrint,
    name: 'Coleiras e acessórios',
    description: 'Modelos confortáveis para passeios seguros e cheios de estilo.',
  },
  {
    icon: Bath,
    name: 'Produtos de higiene',
    description: 'Shampoos, escovas, tapetes higiênicos e cuidados para a casa.',
  },
  {
    icon: Cat,
    name: 'Caminhas e roupinhas',
    description: 'Conforto para descanso e peças fofas para dias mais frescos.',
  },
];

export const testimonials = [
  {
    name: 'Mariana Lopes',
    pet: 'Tobias',
    comment: 'Meu cachorro voltou cheiroso e super tranquilo. Atendimento excelente!',
  },
  {
    name: 'Rafael Mendes',
    pet: 'Luna',
    comment: 'Agendei pelo WhatsApp e foi tudo muito rápido. A Luna foi tratada com muito cuidado.',
  },
  {
    name: 'Camila Duarte',
    pet: 'Milo',
    comment: 'Ambiente limpo, equipe atenciosa e ótimo acabamento na tosa. Recomendo demais.',
  },
];

export const faqs = [
  {
    question: 'Como agendar banho e tosa?',
    answer: 'Basta clicar em um botão de WhatsApp no site e combinar o melhor horário com a equipe.',
  },
  {
    question: 'Vocês atendem gatos?',
    answer: 'Sim. O atendimento para gatos é feito com cuidado, calma e horários organizados.',
  },
  {
    question: 'Quanto tempo dura o banho e tosa?',
    answer: 'Em média entre 1h30 e 3h, dependendo do porte, pelagem e serviço escolhido.',
  },
  {
    question: 'Posso acompanhar meu pet?',
    answer: 'A equipe orienta caso a caso para manter o pet calmo e o ambiente seguro.',
  },
  {
    question: 'Quais formas de pagamento são aceitas?',
    answer: 'Dinheiro, Pix, cartões de débito e crédito. Condições podem variar por serviço.',
  },
];

export const contactItems = [
  { icon: MapPin, label: 'Rua das Patinhas, 123 - Vila Feliz, São Paulo/SP' },
  { icon: Clock, label: 'Segunda a sábado, das 8h às 18h' },
  { icon: MessageCircle, label: '(11) 99999-9999' },
  { icon: Mail, label: 'contato@petcarefeliz.com.br' },
];

export const StarIcon = Star;
