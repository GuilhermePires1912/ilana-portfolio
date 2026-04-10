import { TranslationStrings } from '../types';

export const translations: Record<'en' | 'pt', TranslationStrings> = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      role: 'Video Editor & Creative Specialist',
      tagline: 'Turning raw footage into stories that move people.',
      cta: 'View Work',
    },
    work: {
      title: 'Selected Work',
      watchVideo: 'Watch Video',
      filters: {
        all: 'All',
        tv: 'TV & Broadcast',
        social: 'Social Media',
        institutional: 'Institutional',
        trailer: 'Trailers & Teasers',
      },
    },
    about: {
      title: 'About Ilana',
      bio: [
        'Over 10 years of experience crafting visual narratives for some of Brazil\'s most iconic media brands. Currently Creative Analyst II at Globoplay, where I lead video editing for digital products, films, and original series.',
        'My background spans the full creative spectrum — from broadcast-ready institutional content at Globo to high-impact social media campaigns, trailers, and teasers. I thrive at the intersection of editorial instinct and technical precision.',
        'Trained in Cinema and Advertising at PUC-Rio, with studies in Communication Design at the University of the Arts London. Fluent in English, I bring a global perspective to every project.',
      ],
      skills: 'Core Skills',
      education: 'Education',
      languages: 'Languages',
    },
    contact: {
      title: 'Let\'s Work Together',
      subtitle: 'Available for freelance projects and collaborations.',
      email: 'Send an Email',
      portfolio: 'View on Vimeo',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  pt: {
    nav: {
      work: 'Trabalhos',
      about: 'Sobre',
      contact: 'Contato',
    },
    hero: {
      role: 'Editora de Vídeo & Especialista Criativa',
      tagline: 'Transformando imagens brutas em histórias que emocionam.',
      cta: 'Ver Trabalhos',
    },
    work: {
      title: 'Trabalhos Selecionados',
      watchVideo: 'Assistir Vídeo',
      filters: {
        all: 'Todos',
        tv: 'TV & Broadcast',
        social: 'Redes Sociais',
        institutional: 'Institucional',
        trailer: 'Trailers & Teasers',
      },
    },
    about: {
      title: 'Sobre Ilana',
      bio: [
        'Mais de 10 anos de experiência criando narrativas visuais para algumas das marcas de mídia mais icônicas do Brasil. Atualmente Analista Criativa II no Globoplay, onde lidero a edição de vídeo para produtos digitais, filmes e séries originais.',
        'Minha trajetória percorre o espectro criativo completo — de conteúdo institucional pronto para broadcast na Globo a campanhas de alto impacto nas redes sociais, trailers e teasers. Me destaco na interseção entre instinto editorial e precisão técnica.',
        'Formada em Cinema e Publicidade pela PUC-Rio, com estudos em Design de Comunicação pela University of the Arts London. Com inglês fluente, trago uma perspectiva global para cada projeto.',
      ],
      skills: 'Habilidades',
      education: 'Formação',
      languages: 'Idiomas',
    },
    contact: {
      title: 'Vamos Trabalhar Juntos',
      subtitle: 'Disponível para projetos freelance e colaborações.',
      email: 'Enviar E-mail',
      portfolio: 'Ver no Vimeo',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
    },
  },
};
