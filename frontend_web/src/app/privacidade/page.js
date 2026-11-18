'use client';
import Link from 'next/link';

export default function PoliticaPrivacidadeTermosPage() {
  return (
    <div className="min-h-screen bg-[#03132e] text-slate-200 font-sans">
      {/* HEADER INSTITUCIONAL */}
      <header className="w-full bg-white border-b-[6px] border-[#022888] py-4 px-6 md:px-12 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <img src="/prefeitura_logo_sem_fundo_quadrada.png" alt="Prefeitura de Cachoeiras de Macacu" className="h-12 w-auto object-contain" />
          <div className="h-8 w-[2px] bg-slate-200 rounded-full"></div>
          <img src="/logo_secretaria_logo_sem_fundo_comprida.png" alt="Secretaria de Sustentabilidade" className="h-9 w-auto object-contain" />
        </div>
        <Link href="/" className="px-4 py-2 bg-[#022888] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition-colors">
          ← Voltar ao Portal
        </Link>
      </header>

      <main className="max-w-4xl mx-auto p-6 md:p-12 space-y-8">
        <div className="bg-[#0a234f] border border-[#133570] rounded-2xl p-6 md:p-8 shadow-xl">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">
            Documento Institucional Oficial · LGPD &amp; Termos de Uso
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-white mt-2">
            Política de Privacidade, Proteção de Dados (LGPD) e Termos de Uso — SMIIC
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Sistema Municipal Integrado de Inteligência Climática — Prefeitura Municipal de Cachoeiras de Macacu / RJ.
          </p>
        </div>

        {/* 1. NATUREZA DO APLICATIVO E ISENÇÃO DE SOCORRO EMERGENCIAL */}
        <section className="bg-red-950/40 border-2 border-red-600/60 rounded-2xl p-6 md:p-8 space-y-3">
          <h2 className="text-lg font-black text-red-400 uppercase tracking-wide flex items-center gap-2">
            <span>⚠️</span> 1. Declaração de Natureza Informativa e Isenção de Socorro Imediato
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            O aplicativo e o portal do <strong>Sistema Municipal Integrado de Inteligência Climática (SMIIC)</strong> constituem uma ferramenta governamental de <strong>apoio comunitário, ciência cidadã, prevenção e mapeamento colaborativo</strong> de eventos climáticos e ambientais no Município de Cachoeiras de Macacu.
          </p>
          <p className="text-sm text-slate-200 leading-relaxed font-semibold">
            O envio de relatos, fotos ou coordenadas por meio deste aplicativo NÃO substitui os canais oficiais de socorro de urgência e NÃO aciona despacho automático de viaturas de resgate, salvamento ou ambulâncias.
          </p>
          <p className="text-xs text-red-300 leading-relaxed">
            Em qualquer situação de risco iminente à vida, integridade física, desabamento, alagamento severo ou incêndio, o cidadão deve acionar imediatamente os canais telefônicos de emergência: <strong>Defesa Civil (199 ou Plantão 21 95947-9945)</strong>, <strong>Corpo de Bombeiros (193)</strong>, <strong>SAMU (192)</strong> ou <strong>Polícia Militar (190)</strong>.
          </p>
        </section>

        {/* 2. BASE LEGAL E LGPD */}
        <section className="bg-[#0a234f] border border-[#133570] rounded-2xl p-6 md:p-8 space-y-4">
          <h2 className="text-lg font-black text-white uppercase tracking-wide">
            2. Base Legal e Tratamento de Dados pelo Poder Público (LGPD)
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            O tratamento de dados pessoais realizado pelo SMIIC observa integralmente a <strong>Lei Geral de Proteção de Dados Pessoais (Lei Federal nº 13.709/2018 — LGPD)</strong>, em especial os <strong>Artigos 7º, inciso III, e 23</strong> (tratamento e uso compartilhado de dados pela Administração Pública necessários à execução de políticas públicas de proteção, defesa civil, monitoramento ambiental e preservação da vida), bem como o <strong>Marco Civil da Internet (Lei Federal nº 12.965/2014)</strong>.
          </p>
        </section>

        {/* 3. DADOS COLETADOS E PERMISSÕES DO DISPOSITIVO */}
        <section className="bg-[#0a234f] border border-[#133570] rounded-2xl p-6 md:p-8 space-y-4">
          <h2 className="text-lg font-black text-white uppercase tracking-wide">
            3. Dados Coletados e Permissões do Aplicativo Mobile
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
            <li>
              <strong className="text-white">Dados Cadastrais (Cidadão e Servidor):</strong> Nome completo, endereço de e-mail, telefone de contato e bairro/localidade de referência, utilizados exclusivamente para autenticação segura, prevenção de trotes e eventual contato técnico pelas equipes municipais.
            </li>
            <li>
              <strong className="text-white">Localização Geográfica Precisa (GPS — Apenas Durante o Uso):</strong> Coletada exclusivamente no momento em que o usuário utiliza o mapa ou registra voluntariamente um aviso de situação climática, com a finalidade de posicionar a ocorrência na Sala de Situação. O aplicativo <strong>não realiza rastreamento oculto em segundo plano</strong>.
            </li>
            <li>
              <strong className="text-white">Câmera e Galeria de Fotos:</strong> Acessadas somente mediante ação voluntária do usuário para anexar evidência fotográfica da ocorrência ambiental ou climática relatada.
            </li>
          </ul>
        </section>

        {/* 4. RESPONSABILIDADE DO USUÁRIO E VEDAÇÃO A TROTES */}
        <section className="bg-[#0a234f] border border-[#133570] rounded-2xl p-6 md:p-8 space-y-4">
          <h2 className="text-lg font-black text-white uppercase tracking-wide">
            4. Dever de Veracidade e Vedação a Comunicações Falsas
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            O usuário compromete-se a fornecer apenas informações verdadeiras e fotografias reais correspondentes à situação climática relatada. A comunicação falsa de crime, desastre ou perigo inexistente que provoque alarme ou mobilize indevidamente o serviço público sujeita o infrator às sanções penais e administrativas cabíveis (<strong>Art. 340 do Código Penal Brasileiro e Art. 41 da Lei de Contravenções Penais</strong>), além do bloqueio imediato da credencial de acesso.
          </p>
        </section>

        {/* 5. DIREITOS DO TITULAR E EXCLUSÃO DE CONTA */}
        <section className="bg-[#0a234f] border border-[#133570] rounded-2xl p-6 md:p-8 space-y-4">
          <h2 className="text-lg font-black text-white uppercase tracking-wide">
            5. Direitos do Titular e Solicitação de Exclusão de Conta (Google Play / App Store)
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Em conformidade com o Art. 18 da LGPD e com as políticas de dados das lojas oficiais (Google Play Store e Apple App Store), o cidadão pode, a qualquer momento, solicitar a confirmação, correção ou a <strong>exclusão definitiva de sua conta e de seus dados pessoais cadastrais</strong> diretamente junto à Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos ou pelos canais oficiais de Ouvidoria da Prefeitura Municipal de Cachoeiras de Macacu.
          </p>
        </section>
      </main>
    </div>
  );
}
