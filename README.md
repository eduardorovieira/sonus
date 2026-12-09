# 🎵 SONUS

O **SONUS** é um player web de sons ambientes em loop infinito, feito para ajudar no foco, no relaxamento e no sono. Escolha um som, aperte o play e ele toca sem parar — sem engasgo na hora de recomeçar.

🔗 **Acesse:** https://sonus-iota.vercel.app/

---

## ✨ Funcionalidades

- 🎛️ **Player dinâmico:** escolha qualquer som no grid e ele começa a tocar no rodapé.
- 🔁 **Loop sem engasgos:** reprodução contínua com crossfade entre dois players de áudio.
- 🏷️ **Filtro por categoria:** Foco, Sono e Inspirador.
- 🌙 **Tema claro e escuro:** alternância com a preferência salva no `localStorage`.
- 📱 **Interface responsiva:** layout adaptado para celular e desktop.
- 📲 **PWA:** instalável na tela inicial.

## 🚀 Tecnologias utilizadas

- **React 19**
- **Vite**
- **JavaScript (ES6+)**
- **CSS3**
- **Firebase Firestore** (API REST, sem SDK) — lista de sons
- **Firebase Storage** — capas (`capas/`) e áudios (`sons/`)
- **Vercel** — deploy

## 🗂️ Estrutura do projeto

```
sonus/
├── public/
│   ├── icons/            # ícones do PWA (192 e 512)
│   └── nebula.ico        # favicon
├── src/
│   ├── components/
│   │   ├── Header.jsx    # logo, troca de tema e filtro
│   │   ├── NavBar.jsx    # botões de categoria
│   │   ├── Grid.jsx      # cards dos sons
│   │   └── Footer.jsx    # player com loop e crossfade
│   ├── App.jsx           # busca a playlist no Firestore
│   └── main.jsx
├── index.html
└── vite.config.js        # plugin vite-plugin-pwa
```

## 🧠 Decisões técnicas

- **Dois players com crossfade, em vez de&#32;`audio.loop`:** o loop é feito com dois elementos `<audio>` que se alternam com um fade de 2 segundos. Isso esconde a costura do loop mesmo em arquivos que não são perfeitos e permite o fade na troca de música. O preço é mais código e o risco de sobreposição na troca rápida de som , com a migração para `audio.loop` na repetição mapeada como próximo passo.
  
- **Firestore via API REST:** a playlist é buscada com `fetch` direto no endpoint do Firestore, sem instalar o SDK do Firebase. Cada documento da coleção `playlist` tem `titulo`, `categoria`, `url_capa` e `url_audio` — é o documento que liga a capa certa ao som certo.

## 🔊 Sobre os sons

Os sons foram gerados por IA.

## 📌 Próximos passos

- [ ] Revisar e publicar novos sons
- [ ] Migrar a repetição do loop para `audio.loop`, mantendo o crossfade só na troca de música
- [ ] Acessibilidade para navegação por teclado e rótulos nos controles
