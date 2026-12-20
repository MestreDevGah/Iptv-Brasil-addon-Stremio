const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Simple XML parser for XSPF
function parseXSPF(xmlContent) {
    // Remove prefixos de namespace (ex: <ns0:track> -> <track>, </ns0:track> -> </track>)
    const cleanXml = xmlContent
        .replace(/<\/(\w+):/g, '</')
        .replace(/<(\w+):/g, '<');
    const tracks = [];
    const trackRegex = /<track>([\s\S]*?)<\/track>/g;
    let match;

    while ((match = trackRegex.exec(cleanXml)) !== null) {
        const trackXml = match[1];

        const locationMatch = trackXml.match(/<location>(.*?)<\/location>/);
        const titleMatch = trackXml.match(/<title>(.*?)<\/title>/);
        const idMatch = trackXml.match(/<id>(.*?)<\/id>/);
        
        if (locationMatch && titleMatch) {
            tracks.push({
                id: idMatch ? idMatch[1] : tracks.length.toString(),
                name: titleMatch[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"'),
                url: locationMatch[1].replace(/&amp;/g, '&')
            });
        }
    }
    
    return tracks;
}

// Load channels
let channels = [];

function loadChannels() {
    try {
        const xspfPath = path.join(__dirname, 'canais_brasileiros.xspf');
        const xmlContent = fs.readFileSync(xspfPath, 'utf-8');
        channels = parseXSPF(xmlContent);
        
        // Add genre and logo
        channels.forEach((ch, index) => {
            ch.id = `iptvbr:${index}`;
            ch.genre = getGenreFromTitle(ch.name);
            ch.logo = getLogoFromTitle(ch.name);
        });
        
        console.log(`Carregados ${channels.length} canais`);
    } catch (error) {
        console.error('Erro ao carregar canais:', error);
        channels = [];
    }
}

function getGenreFromTitle(title) {
    const lower = title.toLowerCase();
    
    if (lower.includes('news') || lower.includes('noticias') || lower.includes('jornal') || 
        lower.includes('bandnews') || lower.includes('globonews') || lower.includes('record news')) {
        return 'news';
    }
    if (lower.includes('sport') || lower.includes('esporte') || lower.includes('espn') || 
        lower.includes('combate') || lower.includes('band sports') || lower.includes('premiere')) {
        return 'sports';
    }
    if (lower.includes('kids') || lower.includes('infantil') || lower.includes('cartoon') || 
        lower.includes('nickelodeon') || lower.includes('disney') || lower.includes('gloob') || 
        lower.includes('sbt kids')) {
        return 'kids';
    }
    if (lower.includes('movie') || lower.includes('filme') || lower.includes('telecine') || 
        lower.includes('hbo') || lower.includes('cinemax') || lower.includes('premiere') || 
        lower.includes('sony movies') || lower.includes('megapix')) {
        return 'movies';
    }
    if (lower.includes('documentary') || lower.includes('documentario') || lower.includes('discovery') || 
        lower.includes('history') || lower.includes('natgeo') || lower.includes('national geographic') || 
        lower.includes('animal planet')) {
        return 'documentary';
    }
    if (lower.includes('music') || lower.includes('musica') || lower.includes('mtv') || 
        lower.includes('vh1') || lower.includes('multishow') || lower.includes('music box')) {
        return 'music';
    }
    return 'entertainment';
}

function getLogoFromTitle(title) {
    const lower = title.toLowerCase();
    
    const logos = {
        'globo': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/TV_Globo_2021_logo.svg/320px-TV_Globo_2021_logo.svg.png',
        'record': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/RecordTV_logo.svg/320px-RecordTV_logo.svg.png',
        'sbt': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/SBT_2019_logo.svg/320px-SBT_2019_logo.svg.png',
        'band': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Band_logo_2021.svg/320px-Band_logo_2021.svg.png',
        'sportv': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Sportv_logo.svg/320px-Sportv_logo.svg.png',
        'premiere': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Premiere_Clubs_logo.svg/320px-Premiere_Clubs_logo.svg.png',
        'multishow': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Multishow_logo.svg/320px-Multishow_logo.svg.png',
        'gnt': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/GNT_logo.svg/320px-GNT_logo.svg.png',
        'vh1': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/VH1_logo.svg/320px-VH1_logo.svg.png',
        'mtv': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/MTV_logo_2021.svg/320px-MTV_logo_2021.svg.png',
        'history': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/History_Channel_logo.svg/320px-History_Channel_logo.svg.png',
        'discovery': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Discovery_Channel_logo.svg/320px-Discovery_Channel_logo.svg.png',
        'natgeo': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/National_Geographic_Channel_logo.svg/320px-National_Geographic_Channel_logo.svg.png',
        'fox': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Fox_Channel_logo.svg/320px-Fox_Channel_logo.svg.png',
        'tnt': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/TNT_logo.svg/320px-TNT_logo.svg.png',
        'space': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Space_Channel_logo.svg/320px-Space_Channel_logo.svg.png',
        'warner': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Warner_Bros._logo.svg/320px-Warner_Bros._logo.svg.png',
        'sony': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Sony_Entertainment_Television_logo.svg/320px-Sony_Entertainment_Television_logo.svg.png',
        'axn': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/AXN_logo.svg/320px-AXN_logo.svg.png',
        'cinemax': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Cinemax_logo.svg/320px-Cinemax_logo.svg.png',
        'hbo': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/HBO_logo.svg/320px-HBO_logo.svg.png',
        'telecine': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Telecine_logo.svg/320px-Telecine_logo.svg.png',
        'combate': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Combate_logo.svg/320px-Combate_logo.svg.png',
        'espn': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/ESPN_logo.svg/320px-ESPN_logo.svg.png',
        'bandnews': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/BandNews_TV_logo.svg/320px-BandNews_TV_logo.svg.png',
        'band sports': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Sportv_logo.svg/320px-Sportv_logo.svg.png',
        'globonews': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/GloboNews_logo.svg/320px-GloboNews_logo.svg.png',
        'globoplay': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Globoplay_logo.svg/320px-Globoplay_logo.svg.png',
        'gloob': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Gloob_logo.svg/320px-Gloob_logo.svg.png',
        'canal brasil': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Canal_Brasil_logo.svg/320px-Canal_Brasil_logo.svg.png',
        'tv brasil': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/TV_Brasil_logo.svg/320px-TV_Brasil_logo.svg.png',
        'tv camara': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/TV_C%C3%A2mara_logo.svg/320px-TV_C%C3%A2mara_logo.svg.png',
        'tv senado': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/TV_Senado_logo.svg/320px-TV_Senado_logo.svg.png',
    };
    
    for (const [key, logo] of Object.entries(logos)) {
        if (lower.includes(key)) {
            return logo;
        }
    }
    
    return 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Television_icon.svg/320px-Television_icon.svg.png';
}

// Load manifest
const manifest = {
    "id": "com.mestredevgah.iptvbrasil",
    "version": "1.0.0",
    "name": "IPTV Brasil - Mestre Dev GAH",
    "description": "Addon Stremio com canais de TV brasileiros, organizado por Mestre Dev GAH.",
    "resources": ["catalog", "stream", "meta"],
    "types": ["tv"],
    "catalogs": [
        {
            "type": "tv",
            "id": "iptv-brasil",
            "name": "IPTV Brasil",
            "genres": ["news", "sports", "entertainment", "movies", "kids", "documentary", "music"],
            "extra": [
                { "name": "search", "isRequired": false },
                { "name": "genre", "isRequired": false }
            ]
        }
    ],
    "idPrefixes": ["iptvbr:"],
    "contactEmail": "mestredevgah@example.com"
};

// Create server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // Manifest endpoint
    if (pathname === '/manifest.json') {
        res.writeHead(200);
        res.end(JSON.stringify(manifest, null, 2));
        return;
    }
    
    // Catalog endpoint (supports search & genre filter)
    if (pathname.startsWith('/catalog/tv/iptv-brasil')) {
        let searchQuery = parsedUrl.query && parsedUrl.query.search ? parsedUrl.query.search.toLowerCase() : '';
        let genreQuery = parsedUrl.query && parsedUrl.query.genre ? parsedUrl.query.genre : '';

        // Handle path parameters like /catalog/tv/iptv-brasil/search=query.json or /catalog/tv/iptv-brasil/genre=sports.json
        const searchMatch = pathname.match(/\/search=([^/]+)\.json$/);
        if (searchMatch) {
            searchQuery = decodeURIComponent(searchMatch[1]).toLowerCase();
        }

        const genreMatch = pathname.match(/\/genre=([^/]+)\.json$/);
        if (genreMatch) {
            genreQuery = decodeURIComponent(genreMatch[1]);
        }

        let filtered = channels;
        if (searchQuery) {
            filtered = filtered.filter(ch => ch.name.toLowerCase().includes(searchQuery));
        }
        if (genreQuery) {
            filtered = filtered.filter(ch => ch.genre === genreQuery);
        }

        const metas = filtered.map(ch => ({
            id: ch.id,
            type: 'tv',
            name: ch.name,
            genres: [ch.genre],
            poster: ch.logo,
            posterShape: 'regular',
            background: ch.logo,
            logo: ch.logo
        }));

        res.writeHead(200);
        res.end(JSON.stringify({ metas }));
        return;
    }
    
    // Stream endpoint
    const streamMatch = pathname.match(/^\/stream\/tv\/(.+)\.json$/);
    if (streamMatch) {
        const id = decodeURIComponent(streamMatch[1]);
        const channel = channels.find(ch => ch.id === id);
        
        if (!channel) {
            res.writeHead(404);
            res.end(JSON.stringify({ streams: [] }));
            return;
        }
        
        const streams = [{
            url: channel.url,
            name: channel.name,
            behaviorHints: {
                notWebReady: false,
                bingeGroup: `iptvbr-${channel.genre}`
            }
        }];
        
        res.writeHead(200);
        res.end(JSON.stringify({ streams }));
        return;
    }
    
    // Meta endpoint
    const metaMatch = pathname.match(/^\/meta\/tv\/(.+)\.json$/);
    if (metaMatch) {
        const id = decodeURIComponent(metaMatch[1]);
        const channel = channels.find(ch => ch.id === id);
        
        if (!channel) {
            res.writeHead(404);
            res.end(JSON.stringify({ meta: null }));
            return;
        }
        
        const meta = {
            id: channel.id,
            type: 'tv',
            name: channel.name,
            genres: [channel.genre],
            poster: channel.logo,
            posterShape: 'regular',
            background: channel.logo,
            logo: channel.logo,
            description: `Canal brasileiro: ${channel.name}`
        };
        
        res.writeHead(200);
        res.end(JSON.stringify({ meta }));
        return;
    }
    
    // Health check
    if (pathname === '/health') {
        res.writeHead(200);
        res.end(JSON.stringify({ status: 'ok', channels: channels.length }));
        return;
    }
    
    // 404
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
});

// Start server
const PORT = process.env.PORT || 7000;

loadChannels();

server.listen(PORT, () => {
    console.log(`Addon Stremio rodando em http://localhost:${PORT}`);
    console.log(`Manifest: http://localhost:${PORT}/manifest.json`);
    console.log(`Catalog: http://localhost:${PORT}/catalog/tv/iptv-brasil.json`);
});
