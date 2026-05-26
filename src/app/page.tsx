import Link from "next/link";
import DeliveryDiningIcon from "@mui/icons-material/DeliveryDining";
import SpeedIcon from "@mui/icons-material/Speed";
import RouteIcon from "@mui/icons-material/Route";
import AssessmentIcon from "@mui/icons-material/Assessment";
import styles from "./landing.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          <DeliveryDiningIcon fontSize="large" />
          Easy Delivery
        </Link>
        <Link href="/login" className={styles.secondaryBtn} style={{ padding: '8px 24px', fontSize: '1rem' }}>
          Entrar
        </Link>
      </nav>

      {/* Hero Section */}
      <header className={styles.hero}>
        <span className={styles.heroTag}>Logística Simplificada</span>
        <h1 className={styles.heroTitle}>
          A gestão completa para o seu <span>delivery</span> decolar.
        </h1>
        <p className={styles.heroDescription}>
          Controle pedidos, gerencie motoboys e otimize rotas em uma única plataforma intuitiva e poderosa.
        </p>
        <div className={styles.ctaGroup}>
          <Link href="/login" className={styles.primaryBtn}>
            Entrar no Sistema
          </Link>
          <a href="#features" className={styles.secondaryBtn}>
            Conhecer Recursos
          </a>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Tudo o que você precisa</h2>
          <p style={{ color: '#5c5c5c', fontSize: '1.125rem' }}>
            Ferramentas feitas para agilizar sua operação e aumentar sua produtividade.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <SpeedIcon fontSize="large" />
            </div>
            <h3 className={styles.featureTitle}>Gestão de Pedidos</h3>
            <p className={styles.featureText}>
              Acompanhe o status de cada pedido em tempo real, desde a preparação até a entrega final.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <DeliveryDiningIcon fontSize="large" />
            </div>
            <h3 className={styles.featureTitle}>Controle de Motoboys</h3>
            <p className={styles.featureText}>
              Gerencie sua equipe, aloque entregas e acompanhe o desempenho individual de cada motoboy.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <RouteIcon fontSize="large" />
            </div>
            <h3 className={styles.featureTitle}>Rotas Inteligentes</h3>
            <p className={styles.featureText}>
              Visualize entregas no mapa e planeje rotas eficientes para reduzir o tempo e custo de entrega.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <AssessmentIcon fontSize="large" />
            </div>
            <h3 className={styles.featureTitle}>Relatórios e Insights</h3>
            <p className={styles.featureText}>
              Tenha uma visão clara do seu negócio com dados precisos sobre volume de pedidos e produtividade.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <Link href="/" className={styles.footerLogo}>
          Easy Delivery
        </Link>
        <p className={styles.footerText}>
          © {new Date().getFullYear()} Easy Delivery. Todos os direitos reservados.
        </p>
        <p className={styles.footerText} style={{ marginTop: '8px' }}>
          Desenvolvido para máxima eficiência logística.
        </p>
      </footer>
    </div>
  );
}
