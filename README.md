# IPTV Brasil - Addon para Stremio
Desenvolvido por Mestre Dev GAH

Addon Stremio para assistir canais de TV brasileiros via IPTV.

## 📥 Download para VLC/IPTV Players
- [Baixar Lista M3U](https://raw.githubusercontent.com/MestreDevGah/Iptv-Brasil-addon-Stremio/main/canais_brasileiros.m3u)
- [Baixar Lista XSPF](https://raw.githubusercontent.com/MestreDevGah/Iptv-Brasil-addon-Stremio/main/canais_brasileiros.xspf)

---

## Canais Incluídos (299 canais)

### Canais Abertos
- **Globo** (Globo SP, Globo Brasília, GloboNews, Globoplay Novelas, Gloob)
- **Record** (Record SP, Record RJ, Record Brasília, Record Goiás, Record Belém, Record Itapoan, Record Interior SP)
- **SBT** (SBT Nacional, SBT Cuiabá, SBT Interior, SBT Nova Mutum, SBT Rondonópolis, SBT Kids, SBT News)
- **Band** (Band, Band Sports, BandNews)
- **TV Brasil**, **TV Câmara**, **TV Senado**

### Canais por Assinatura - Esportes
- **Sportv**, **Sportv+**
- **Premiere** (Clubes)
- **ESPN Brazil**
- **Combate**
- **Band Sports**

### Canais por Assinatura - Entretenimento
- **Multishow**
- **GNT**
- **Vh1**
- **MTV** (Biggest Pop, Catfish, Classic, Pluto TV)
- **Sony Channel Brazil**
- **Sony Movies Brazil**
- **AXN Brazil**
- **Warner Channel**
- **TNT Latin America Brazil**
- **Space**
- **Fox**
- **Studio Universal**
- **TLC Latin America Brazil**
- **History Brazil**
- **Discovery Kids/World Brazil**
- **NatGeo**
- **Cinemax**
- **HBO**
- **Telecine** (Action, Cult, Fun, Premium, Touch)

### Canais Infantis
- **Gloob**
- **Nickelodeon Brazil**
- **Cartoon Network Latin America Brazil**
- **Discovery Kids Brazil**
- **SBT Kids**
- **Pluto TV Anime BR**
- **Tooncast Brazil**

### Canais de Notícias
- **GloboNews**
- **BandNews**
- **Record News**
- **SBT News**

### Canais de Documentários
- **Discovery Brazil**
- **History Brazil**
- **NatGeo**
- **Travel Box Brazil**

### Canais de Música
- **Multishow**
- **MTV Brazil**
- **Vh1**
- **Music Box Brazil**

### Canais Pluto TV Brasil
- **Pluto TV Anime BR**
- **Pluto TV Cine Comédia**
- **Pluto TV Novelas BR**
- **BET Pluto TV BR**
- **Comedy Central Pluto TV BR**
- **MTV Pluto TV BR**
- **FailArmy Brazil**
- **The Pet Collective Brazil**
- **Kenan & Kel BR**
- **Naruto Brazil**
- **One Piece BR**

### Outros
- **Red Bull TV BR**
- **Canal Brasil**
- **Play TV Brazil**
- **ISTV Brazil**
- **Lifetime Latin America Brazil**
- **AMC Latin America Brazil**
- **A&E Latin America Brazil**

## Como Instalar no Stremio

### Método 1: Execução Local (Recomendado para desenvolvimento)

1. Clone ou baixe este repositório
2. Execute o servidor:
   ```bash
   cd stremio-iptv-brasil
   node index.js
   ```
3. No Stremio, vá em **Configurações > Addons > Addon Local**
4. Adicione a URL: `http://localhost:7000/manifest.json`

### Método 2: Hospedagem Online (Para uso permanente)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/MestreDevGah/Iptv-Brasil-addon-Stremio)

Basta clicar no botão acima para hospedar o seu próprio addon gratuitamente na Render com um clique!

Ou faça manualmente:
1. Conecte este repositório no Render.com
2. Build Command: `npm install`
3. Start Command: `node index.js`
4. Use a URL gerada no Stremio: 
   `https://seu-addon.onrender.com/manifest.json`

### Método 3: Usando o arquivo XSPF diretamente

Se preferir não usar o addon, você pode usar o arquivo `canais_brasileiros.xspf` diretamente no:
- **VLC Media Player**: Mídia > Abrir Arquivo > selecione o .xspf
- **IPTV Players** que suportam XSPF
- **Stremio** via addon de playlist M3U/XSPF genérico

## Estrutura do Projeto

```
stremio-iptv-brasil/
├── index.js              # Servidor do addon (sem dependências externas)
├── manifest.json         # Manifesto do addon Stremio
├── package.json          # Configuração do npm
├── canais_brasileiros.xspf  # Playlist com 432 canais brasileiros
└── README.md             # Este arquivo
```

## Endpoints da API

| Endpoint | Descrição |
|----------|-----------|
| `GET /manifest.json` | Manifesto do addon |
| `GET /catalog/tv/iptv-brasil.json` | Lista de todos os canais |
| `GET /stream/tv/iptvbr:{id}.json` | Stream de um canal específico |
| `GET /meta/tv/iptvbr:{id}.json` | Metadados de um canal |
| `GET /health` | Health check (status + qtd canais) |

## Personalização

### Adicionar/Remover Canais
Edite o arquivo `canais_brasileiros.xspf` mantendo o formato XSPF padrão.

### Alterar Logos
Modifique a função `getLogoFromTitle()` no `index.js` para usar seus próprios logos.

### Adicionar Gêneros
Modifique a função `getGenreFromTitle()` no `index.js`.

## Solução de Problemas

### Canal não abre
- Alguns streams podem estar offline ou geo-bloqueados
- Tente outro canal similar
- Verifique se o VLC abre o stream diretamente

### Addon não aparece no Stremio
- Verifique se o servidor está rodando (`curl http://localhost:7000/health`)
- Confira se a URL do manifest está correta
- Reinicie o Stremio após adicionar o addon

### Buffering constante
- Alguns streams são instáveis por natureza
- Tente aumentar o cache no VLC/player
- Use conexão cabo ao invés de WiFi

## Aviso Legal

⚠️ **Este addon apenas indexa streams disponíveis publicamente na internet. Não hospedamos nenhum conteúdo. Use por sua conta e risco. Verifique a legalidade do uso de IPTV no seu país.**

## Licença

MIT License - Livre para uso pessoal e modificação.

## Contribuição

Pull requests são bem-vindos! Para adicionar canais:
1. Edite `canais_brasileiros.xspf`
2. Teste se o stream funciona
3. Envie PR

---

**Desenvolvido por Mestre Dev GAH** | Baseado na playlist original do repositório iptv-bot GitHub
