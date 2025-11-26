import logo from "../../assets/images/logo-bs.png"
import iconEmail from "../../assets/images/icon-email.png"
import iconWhats from "../../assets/images/icon-whats.png"
import iconSite from "../../assets/images/icon-site.png"
import iconInsta from "../../assets/images/icon-instagram.png"
import iconLinkedin from "../../assets/images/icon-linkedin.png"
import Languages from "../../components/Languages/Languages"
import { useTranslation } from 'react-i18next';
import './Home.css'

const Home = () => {
  const { t } = useTranslation('home');
  return (
    <div className='containerHome'>
      
      <section className='items'>
        <span><Languages/></span>
        <img src={logo} alt="logo-bs" className='logo' />

        <h2>Brazil Sensations</h2>
        <section className="sectionItems">
          <a href="https://brazilsensations.com/" target='_blank'><button><img src={iconSite} className='icon' /></button></a>
          <a href="https://www.instagram.com/brazilsensations/" target='_blank'><button><img src={iconInsta} className='icon' /></button></a>
          <a href="https://br.linkedin.com/company/brazil-sensations" target='_blank'><button><img src={iconLinkedin} className='icon' /></button></a>
        </section>

        <h2>{t("frMarket")}</h2>
        <h3>Chloé Hathaway: </h3>
        <section className="sectionItems">
          <a href="mailto:chloe.hathaway@brazilsensations.com" title='Chloé'><button><img src={iconEmail} className='icon' /></button></a>
          <a href="https://wa.me/5521984942030" target='_blank' title='Chloé'><button><img src={iconWhats} className='icon' /></button></a>
        </section>

        <h3>Brice Serviere:</h3>
        <section className="sectionItems">
          <a href="mailto:brice.serviere@brazilsensations.com" title='Brice'><button><img src={iconEmail} className='icon' /></button></a>
          <a href="https://wa.me/5521984042030" target='_blank' title='Brice'><button><img src={iconWhats} className='icon' /></button></a>
        </section>

        <h2>{t("esMarket")}</h2>
        <h3>Laura Policastro:</h3>
        <section className="sectionItems">
          <a href="mailto:laura.policastro@brazilsensations.com" title='Laura'><button><img src={iconEmail} className='icon' /></button></a>
          <a href="https://wa.me/5521994852232" target='_blank' title='Laura'><button><img src={iconWhats} className='icon' /></button></a>
        </section>

      </section>
    </div>
  )
}

export default Home