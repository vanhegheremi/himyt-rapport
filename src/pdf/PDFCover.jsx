import { Page, View, Text, Image } from '@react-pdf/renderer';
import '../pdf/fonts.js';
import { S, COLORS } from './PDFStyles.js';

function Footer() {
  return (
    <View style={S.footer} fixed>
      <Text style={S.footerLeft}>HIMYT · Rapport de Mission · Rémi Van Heghe</Text>
      <Text
        style={S.footerRight}
        render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
      />
    </View>
  );
}

export function CoverPage() {
  return (
    <Page size="A4" style={S.coverPage}>
      {/* Top coral block */}
      <View style={S.coverTop}>
        {/* Left: text */}
        <View style={S.coverLeft}>
          <View style={S.coverBadge}>
            <Text style={S.coverBadgeText}>Rocket School · Bachelor Growth Marketing</Text>
          </View>
          <Text style={S.coverTitle}>RAPPORT{'\n'}DE MISSION</Text>
          <View style={S.coverLine} />
          <Text style={S.coverQuote}>
            {'"'}Dans un contexte où un client unique représente plus de 50{'\u202F'}% du chiffre
            d{'\u2019'}affaires, comment la mise en place d{'\u2019'}une stratégie d{'\u2019'}acquisition
            B2B multicanale peut-elle permettre à HIMYT de rééquilibrer son portefeuille clients
            et de ramener la part de Décathlon à 25{'\u202F'}% du CA d{'\u2019'}ici juillet 2027 ?{'"'}
          </Text>
        </View>

        {/* Right: logos */}
        <View style={S.coverLogos}>
          <Image src="/logo-himyt.png" style={{ width: 110, objectFit: 'contain' }} />
          <View style={S.coverLogoSep} />
          <Image src="/logo-rocketschool.png" style={{ width: 110, objectFit: 'contain' }} />
        </View>
      </View>

      {/* Bottom white bar */}
      <View style={S.coverBottom}>
        <View>
          <Text style={S.coverAuthor}>Rémi Van Heghe</Text>
          <Text style={S.coverAuthorSub}>
            Alternant Growth Marketing · HIMYT · Wasquehal · Juillet 2025 / Juin 2026
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{
            fontFamily: 'BarlowCondensed',
            fontSize: 8,
            fontWeight: 700,
            color: COLORS.sky,
            letterSpacing: 0.8,
            textTransform: 'uppercase',
          }}>
            Bachelor Growth Marketing
          </Text>
          <Text style={{
            fontFamily: 'Helvetica',
            fontSize: 7,
            color: COLORS.muted,
            marginTop: 2,
          }}>
            Promotion 2025 / 2026
          </Text>
        </View>
      </View>
    </Page>
  );
}

export function TocPage() {
  const items = [
    { part: null, num: null, title: 'Avant-propos — Remerciements' },
    { part: 'Partie I · Entreprise & Diagnostics', num: null, title: null },
    { part: null, num: '1a', title: 'Histoire & Structure' },
    { part: null, num: '1b', title: 'Offres & Solutions' },
    { part: null, num: '2a', title: 'Diagnostic interne — SWOT · Marketing Mix · Acquisition' },
    { part: null, num: '2b', title: 'Diagnostic externe — PESTEL · Porter · Concurrents' },
    { part: null, num: '3', title: 'Réflexion sur la problématique' },
    { part: null, num: '4', title: 'La problématique' },
    { part: 'Partie II · Plan d\'action', num: null, title: null },
    { part: null, num: 'A1', title: 'Cold Email Automatisé' },
    { part: null, num: 'A2', title: 'Newsletter B2B — L\'Observatoire de l\'IA' },
    { part: null, num: 'A3', title: 'LinkedIn — Présence organique' },
    { part: null, num: 'A4', title: 'Plaquette Commerciale' },
    { part: 'Synthèse', num: null, title: null },
    { part: null, num: '—', title: 'Conclusion' },
    { part: null, num: '—', title: 'Préconisations stratégiques' },
    { part: null, num: '—', title: 'Bilan personnel' },
  ];

  return (
    <Page size="A4" style={S.page}>
      {/* Header */}
      <View style={{ marginBottom: 24 }}>
        <View style={S.badge}><Text style={S.badgeText}>Sommaire</Text></View>
        <Text style={S.sectionTitle}>Table des matières</Text>
        <View style={S.accentLine} />
      </View>

      {items.map((item, i) => {
        if (item.part) {
          return (
            <Text key={i} style={S.tocPart}>{item.part}</Text>
          );
        }
        return (
          <View key={i} style={S.tocRow}>
            {item.num && (
              <Text style={S.tocNum}>{item.num}</Text>
            )}
            <Text style={[S.tocTitle, !item.num && { marginLeft: 20 }]}>{item.title}</Text>
          </View>
        );
      })}

      <Footer />
    </Page>
  );
}
