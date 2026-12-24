# Primeiro dia no Inventário

Jogo 3D de treinamento sobre o trabalho da área de Inventários. É para uma pessoa só e roda no navegador, no celular ou no computador, sem instalar nada.

## Fases

1. **O escritório:** o que a área faz, as regionais, o cronograma anual, quem faz o quê e o uniforme de campo.
2. **Estoque de papel:** extrair a base, contar as bobinas, conciliar, validar o trânsito e ajustar.
3. **Inventário florestal:** dirigir até o módulo e contar as peças.
4. **Porto de Santos:** contar a celulose por comprimento, altura e profundidade.

As fases são obrigatórias e seguem esta ordem: a próxima só abre quando a anterior termina. Quem sai no meio volta de onde parou, e um botão na tela inicial apaga o progresso e recomeça do zero.

O progresso, o nome e o personagem ficam salvos só no navegador de quem joga. Nada é enviado para servidor.

Pessoas, lotes, saldos e valores de ajuste são exemplos fictícios. As faixas de aprovação seguem a política de inventários.

## Como abrir

O jogo carrega arquivos da pasta `pessoas/`, então precisa de um servidor. Abrir o `index.html` com dois cliques não funciona.

```
python3 -m http.server 8000
```

Depois, abra http://localhost:8000.

Qualquer hospedagem de site estático serve. No GitHub Pages: **Settings > Pages > Deploy from a branch > main > / (root)**.

## Como editar

Edite os arquivos em `src/` e rode `python3 montar.py` para gerar o `index.html` de novo. Não edite o `index.html` direto, porque ele é sobrescrito.

| Arquivo | O que tem |
| --- | --- |
| `topo.html` | Telas, menus e estilos |
| `00_motor.js` | Motor 3D em WebGL2, luz e materiais |
| `01_base.js` | Textos comuns, salvamento e diálogos |
| `02_papel.js` | Fase do papel, menu e tela de resultado |
| `03_florestal.js` | Estrada, carro, módulo e roteiro florestal |
| `04_porto.js` | Armazém, ponte rolante, navio e roteiro do porto |
| `05_mapa.js` | Contorno dos estados brasileiros |
| `06_escritorio.js` | Recepção, salão e roteiro do escritório |
| `07_controles.js` | Toque, teclado e movimento |
| `08_pessoas.js` | Leitura e animação dos personagens |
| `09_perfil.js` | Nome, personagem e carregamento por fase |
| `10_imagem.js` | Câmera, desenho da cena e início do jogo |

## Créditos e licenças

- Personagens e movimentos: Microsoft Rocketbox, licença MIT (`pessoas/LICENCA-ROCKETBOX.txt`), com roupas modificadas.
- Mapa: Natural Earth, domínio público.
- As marcas exibidas, como Suzano e SAP, pertencem aos seus donos.
