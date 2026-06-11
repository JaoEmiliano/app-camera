# Trabalho CAM

App Expo que permite capturar e salvar fotos com geolocalização em SQLite.

## Funcionalidades

- Adicionar nova imagem usando câmera ou galeria
- Capturar localização atual no momento do cadastro
- Salvar dados no SQLite: título, URI da imagem, latitude, longitude e data
- Listar todas as imagens em uma galeria
- Exibir imagens em um mapa com marcadores
- Mostrar callout com miniatura e título
- Excluir fotos da galeria

## Estrutura do projeto

- `app/` - telas do Expo Router
  - `add.tsx` - tela de cadastro de fotos
  - `gallery.tsx` - tela de listagem de fotos
  - `map.tsx` - tela de mapa com marcadores
  - `_layout.tsx` - navegação com abas
- `database/` - configuração do banco SQLite
  - `database.ts` - inicialização do banco e criação da tabela
  - `repositories/photosRepository.ts` - operações CRUD
- `types/Photos.ts` - tipo `Photo`

## Instalação

```bash
npm install
npm run start
```

## Como usar

1. Abrir o app
2. Ir para `Galeria`
3. Tocar em `Adicionar imagem`
4. Informar título e escolher foto
5. Permitir acesso à localização
6. Salvar foto
7. Verificar o marcador no `Mapa`