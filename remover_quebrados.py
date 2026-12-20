#!/usr/bin/env python3
"""Remove canais com URLs quebradas do M3U e XSPF."""

import re
import html

# URLs que falharam no VLC (da lista de erros)
URLS_QUEBRADAS = {
    'http://45.162.230.234:1935/agrobrasiltv/agrobrasiltv/playlist.m3u8',
    'http://170.83.49.66:8083/AMCHD/index.m3u8',
    'http://188.115.15.121:8000/play/a02z',
    'http://103.165.207.108:8000/play/a00n/index.m3u8',
    'http://125.227.210.55:4050/VideoInput/play.ts',
    'http://antm.dynu.net:14285/rtp/232.84.1.14:8058',
    'http://170.84.165.204/BAND_HD/index.m3u8',
    'https://cdn-5.nxplay.com.br/BAND_SPORTS/index.m3u8',
    'https://cdn-5.nxplay.com.br/BAND_NEWS/index.m3u8',
    'http://125.227.210.55:1001/VideoInput/play.ts',
    'http://193.33.39.108:9023/play/a01b',
    'https://goliveafrica.media:9998/live/64ede813cfe1a/index.m3u8',
    'http://125.210.152.18:9090/live/FXZL_750.m3u8',
    'https://d25usgadhphvwi.cloudfront.net/hls/main.m3u8',
    'http://143.14.134.107/167/index.m3u8',
    'http://125.227.210.55:1004/VideoInput/play.ts',
    'http://181.224.200.5:2277/play/a00o/index.m3u8',
    'http://15.204.246.24:8080/DiscoveryKidsHD/index.m3u8',
    'http://15.204.246.24:8080/DiscoveryWorldHD/index.m3u8',
    'http://181.78.197.59:8000/play/a07z/index.m3u8',
    'https://cdn.vegasplus.us/vegas/ftv/playlist.m3u8',
    'https://s2.tvdatta.com:3307/hybrid/play.m3u8',
    'https://tvsen6.aynaott.com/foxbusiness/index.m3u8',
    'http://stream.mcquack.net/129/index.m3u8',
    'https://tvsen6.aynaott.com/foxnews/index.m3u8',
    'http://103.253.74.210:7070/stream/124/index.m3u8',
    'https://tvsen7.aynascope.net/foxsports2/index.m3u8',
    'http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/1552.m3u8',
    'https://amg00488-foxdigital-amg00488c4-vizio-us-900.playouts.now.amagi.tv/playlist.m3u8',
    'https://vs20.live.opencaster.com/globiosat_73a904af/index.m3u8',
    'https://livechannel.mdc.akamaized.net/stitch/livechannel/1341/master1400000.m3u8;session=live_stream_1341',
    'http://170.82.202.31/GNT/index.m3u8',
    'http://103.148.210.190:8000/play/a0s8/index.m3u8',
    'http://125.227.210.55:1003/VideoInput/play.ts',
    'https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/cinemax.stream/chunks.m3u8',
    'http://45.177.114.114/HISTORY_2/index.m3u8',
    'http://45.177.114.114/HISTORY/index.m3u8',
    'https://streamer12.xploretv.si/__cl/cg:prod/__c/A1_SI_HISTORYHD_ott/__op/dash-default/__dci/__f/index.m3u8?admin=xploreTv_test_user&redirect=true',
    'http://15.204.246.24:8080/HistoryHD/index.m3u8',
    'https://amg01448-amg01448c16-samsung-in-3495.playouts.now.amagi.tv/playlist/amg01448-samsungindia-historychannelenglish-samsungin/playlist.m3u8',
    'https://frndly.keralive.workers.dev/v1/master/840a24ccd7c75076211d060179b3ad0c64fdc6ca/militaryhistory_live_nr/ab44a8245afe413db1169317ee5cda08/index.m3u8?type=ae2',
    'https://altair.hostingnica.net/hls/mtv_stream/index.m3u8',
    'http://15.204.246.24:8080/MTVHD/index.m3u8',
    'http://170.83.49.66:8083/MUSICBOXBRASILHD/index.m3u8',
    'http://45.177.114.115/PLAY_TV/index.m3u8',
    'https://stmv.webtvninjas.com.br/rctv/rctv/playlist.m3u8',
    'http://170.84.165.204/Record_HD/index.m3u8',
    'http://45.177.114.115/RECORD_NEWS/index.m3u8',
    'https://playpluspoa-lh.akamaihd.net/i/pp_poa@377864/index_720_av-p.m3u8',
    'https://playpluspa-lh.akamaihd.net/i/pp_pa@377468/index_720_av-p.m3u8',
    'https://playplusbsa-lh.akamaihd.net/i/pp_bsa@377860/index_720_av-p.m3u8',
    'https://playplusgoya-lh.akamaihd.net/i/pp_gna@377833/index_720_av-p.m3u8',
    'https://playplussdr-lh.akamaihd.net/i/pp_sdr@377858/index_720_av-b.m3u8',
    'https://playplusrjo-lh.akamaihd.net/i/pp_rj@377859/index_720_av-p.m3u8',
    'https://playplusspo-lh.akamaihd.net/i/pp_sp@350176/index_720_av-p.m3u8',
    'https://cdn-sp2.satlabscloud.com.br/RBS_HD/index.m3u8?token=Mw3YKkujzIi9hYQJ6kAQjQvly2VdBNuGPjHOq',
    'https://video09.logicahost.com.br/sbtcuiaba/sbtcuiaba/playlist.m3u8',
    'https://8994803e454548319ffc0775bc04e0c1.mediatailor.us-east-1.amazonaws.com/v1/master/215c0da80606fed29372070168106400a6ca7e1a/SSAI-TVZyn/index.m3u8',
    'https://video09.logicahost.com.br/sbtmutum/sbtmutum/playlist.m3u8',
    'https://video09.logicahost.com.br/sbtroo/sbtroo/playlist.m3u8',
    'https://a89829b8dca2471ab52ea9a57bc28a35.mediatailor.us-east-1.amazonaws.com/v1/master/0fb304b2320b25f067414d481a779b77db81760d/CanelaTV_SonyCanalNovelas/playlist.m3u8',
    'http://15.204.246.24:8080/SonyHD/index.m3u8',
    'http://45.177.114.115/SONY_MOVIES/index.m3u8',
    'https://r2.amml.in/sony-ten-3-hd/live.m3u8',
    'https://amg00376-magellan-amg00376c13-vizio-us-1392.playouts.now.amagi.tv/playlist/amg00376-magellantv-spacesciencenowmainus-vizious/playlist.m3u8',
    'http://195.178.110.110/sportv2/index.m3u8',
    'http://195.178.110.110/sportv3/index.m3u8',
    'http://15.204.246.24:8080/StudioUniversalHD/index.m3u8',
    'https://d1bl6tskrpq9ze.cloudfront.net/hls/master.m3u8?ads.xumo_channelId=99992529',
    'http://91.228.35.249:8001/1:0:1:6a7:3138:13e:820000:0:0:0:',
    'https://cdn4.skygo.mn/live/disk1/THT/HLSv3-FTA/THT.m3u8',
    'https://restreamer1.tnt.ba/hls/tntkids.m3u8',
    'http://15.204.246.24:8080/TNTHD/index.m3u8',
    'https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/tnt/chunks.m3u8',
    'http://158.172.155.130:8000/play/a0at/index.m3u8',
    'http://168.196.127.137:6001/play/a095/index.m3u8',
    'https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/TNTseries.stream/chunks.m3u8',
    'https://play-fulltv.com.ar/playtvpre/tntsportschile.m3u8',
    'http://170.83.49.66:8083/TRAVELBOXHD/index.m3u8',
    'http://45.177.114.115/TV_BRASIL/index.m3u8',
    'https://5ad482a77183d.streamlock.net/operacaotbomt.com/operacaotbomt.com/playlist.m3u8',
    'https://stream3.camara.gov.br/tv2/manifest.m3u8',
    'https://596639ebdd89b.streamlock.net/8114/8114/playlist.m3u8',
    'http://170.84.165.204/Globo_HD/index.m3u8',
    'http://tvgrandenatalhd.duckdns.org:8080/hls/live.m3u8',
    'https://nord.ayakkabiparti.lol/viasathistory/%3Cscript%20async%20src=%22https://assets.abovedomains.com/javascript/forsale.min.js?d=ayakkabiparti.lol%22%3E%3C/script%3E',
    'http://178.124.179.122:8080/HistoryHD/index.m3u8',
    'http://stream.mcquack.net/202/index.m3u8',
}


def limpar_url(url):
    """Normaliza URL para comparação."""
    return url.strip()


def parse_m3u(caminho):
    """Retorna lista de (nome, url, extinf_linha, url_linha) do M3U."""
    with open(caminho, 'r', encoding='utf-8') as f:
        linhas = f.readlines()

    canais = []
    i = 0
    while i < len(linhas):
        linha = linhas[i].rstrip('\n')
        if linha.startswith('#EXTINF:-1,'):
            nome = linha[len('#EXTINF:-1,'):].strip()
            # Proxima linha nao-vazia e nao-comentario = URL
            j = i + 1
            url = None
            url_idx = None
            while j < len(linhas):
                cand = linhas[j].strip()
                if cand and not cand.startswith('#'):
                    url = cand
                    url_idx = j
                    break
                j += 1
            canais.append({
                'nome': nome,
                'url': url,
                'extinf_idx': i,
                'url_idx': url_idx,
            })
            i = j + 1 if url_idx is not None else i + 1
        else:
            i += 1
    return canais, linhas


def filtrar_m3u(caminho_entrada, caminho_saida):
    canais, linhas = parse_m3u(caminho_entrada)

    removidos = []
    mantidos = []
    for ch in canais:
        if ch['url'] and limpar_url(ch['url']) in URLS_QUEBRADAS:
            removidos.append(ch)
        else:
            mantidos.append(ch)

    # Montar novo conteudo: apenas os canais mantidos, na ordem original
    indices_remover = set()
    for ch in removidos:
        indices_remover.add(ch['extinf_idx'])
        if ch['url_idx'] is not None:
            indices_remover.add(ch['url_idx'])

    novas_linhas = []
    for idx, linha in enumerate(linhas):
        if idx in indices_remover:
            continue
        novas_linhas.append(linha)

    # Garantir que comeca com #EXTM3U
    if novas_linhas and not novas_linhas[0].startswith('#EXTM3U'):
        novas_linhas.insert(0, '#EXTM3U\n')

    with open(caminho_saida, 'w', encoding='utf-8') as f:
        f.writelines(novas_linhas)

    return canais, removidos, mantidos


def parse_xspf(caminho):
    """Retorna lista de track dicts e o conteudo bruto."""
    with open(caminho, 'r', encoding='utf-8') as f:
        conteudo = f.read()

    tracks = []
    track_regex = re.compile(r'<track>([\s\S]*?)</track>', re.DOTALL)
    for match in track_regex.finditer(conteudo):
        track_xml = match.group(1)
        loc_match = re.search(r'<location>(.*?)</location>', track_xml, re.DOTALL)
        title_match = re.search(r'<title>(.*?)</title>', track_xml, re.DOTALL)
        if loc_match and title_match:
            url = loc_match.group(1).strip()
            title = html.unescape(title_match.group(1).strip())
            tracks.append({
                'url': url,
                'title': title,
                'full_match': match.group(0),
                'start': match.start(),
                'end': match.end(),
            })
    return tracks, conteudo


def filtrar_xspf(caminho_entrada, caminho_saida):
    tracks, conteudo = parse_xspf(caminho_entrada)

    removidos = []
    mantidos = []
    for tr in tracks:
        if tr['url'] in URLS_QUEBRADAS:
            removidos.append(tr)
        else:
            mantidos.append(tr)

    # Remover tracks quebradas do conteudo bruto (de tras para frente para nao deslocar indices)
    indices_remover = set()
    for tr in removidos:
        indices_remover.add(id(tr))

    # Reconstruir conteudo sem os tracks removidos
    # Encontrar posicoes dos tracks a remover
    posicoes = []
    for tr in removidos:
        posicoes.append((tr['start'], tr['end']))

    posicoes.sort(reverse=True)
    novo_conteudo = conteudo
    for start, end in posicoes:
        # Remover o track incluindo possiveis espacos em branco ao redor
        trecho = novo_conteudo[start:end]
        # Tentar remover tambem newline anterior ou posterior
        novo_inicio = start
        novo_fim = end
        if start > 0 and novo_conteudo[start - 1] in '\n\r':
            novo_inicio = start - 1
        if end < len(novo_conteudo) and novo_conteudo[end] in '\n\r':
            novo_fim = end + 1
        novo_conteudo = novo_conteudo[:novo_inicio] + novo_conteudo[novo_fim:]

    with open(caminho_saida, 'w', encoding='utf-8') as f:
        f.write(novo_conteudo)

    return tracks, removidos, mantidos


if __name__ == '__main__':
    base = 'E:\\CODE do GAh\\stremio-iptv-brasil'

    print('=== M3U ===')
    canais, removidos_m3u, mantidos_m3u = filtrar_m3u(
        f'{base}\\canais_brasileiros.m3u',
        f'{base}\\canais_brasileiros.m3u',
    )
    print(f'Total canais: {len(canais)}')
    print(f'Removidos: {len(removidos_m3u)}')
    print(f'Mantidos: {len(mantidos_m3u)}')
    for ch in removidos_m3u:
        print(f'  - {ch["nome"]}: {ch["url"]}')

    print()
    print('=== XSPF ===')
    tracks, removidos_xspf, mantidos_xspf = filtrar_xspf(
        f'{base}\\canais_brasileiros.xspf',
        f'{base}\\canais_brasileiros.xspf',
    )
    print(f'Total tracks: {len(tracks)}')
    print(f'Removidos: {len(removidos_xspf)}')
    print(f'Mantidos: {len(mantidos_xspf)}')
    for tr in removidos_xspf:
        print(f'  - {tr["title"]}: {tr["url"]}')
