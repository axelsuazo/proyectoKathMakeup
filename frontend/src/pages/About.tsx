import React from "react";
import "../styles/About.css";

const About: React.FC = () => {
  return (
    <div className="about-container">
      <h1>Sobre Nosotros</h1>

      {/* Logo */}
      <div className="about-logo">
        {/* Aquí agregas tu logo */}
        <img src="/public/Imagenes1/Logo_Kat.png" alt="Logo Kath Makeup" />
      </div>

      {/* Texto descriptivo */}
      <p className="about-text">
        💄 En <strong>Kath Makeup</strong> nos especializamos en la distribución de productos de belleza, ofreciendo siempre lo mejor en calidad y precio. 
        Con más de 4 años de experiencia en el rubro, nos hemos consolidado como una empresa confiable que atiende tanto a clientes al detalle como a mayoristas y distribuidores.
        <br /><br />
        Nuestro compromiso es brindar un servicio cercano, ágil y de confianza, para que cada cliente encuentre en nosotros un aliado en su negocio o en su rutina personal de cuidado y belleza. 🌸✨
        <br /><br />
        En Kath Makeup creemos que la belleza debe ser accesible para todos, y por eso trabajamos día a día para ofrecer variedad, precios competitivos y una atención personalizada que marca la diferencia.
      </p>

      {/* Redes Sociales con iconos */}
      <div className="about-socials">
        <h2>Síguenos</h2>
        <div className="social-links">
          <a href="https://www.facebook.com/share/1CRjLoZ1Yo/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
            <img
              src="/public/Imagenes1/Iconos_Redes/Icono_Facebook.jpg"
              alt="Facebook"
              className="social-icon"
            /> Facebook
          </a>
          <a href="https://api.whatsapp.com/message/E73A57VO6QE6N1?autoload=1&app_absent=0" target="_blank" rel="noopener noreferrer">
            <img
              src="/public/Imagenes1/Iconos_Redes/Icono_Whatsapp1.jpg"
              alt="WhatsApp"
              className="social-icon"
            /> WhatsApp
          </a>
          <a href="https://www.instagram.com/kathmakeup_hn?igsh=dWNkN3Q2a3Nmd2o4" target="_blank" rel="noopener noreferrer">
            <img
              src="/public/Imagenes1/Iconos_Redes/Icono_Instagram.jpg"
              alt="Instagram"
              className="social-icon"
            /> Instagram
          </a>
        </div>
      </div>

      {/* Horario */}
      <div className="about-schedule">
        <h2>Horario de Atención</h2>
        <ul>
          <li><strong>Lunes a Viernes:</strong> 8:00 AM - 6:00 PM</li>
          <li><strong>Fines de Semana:</strong> 8:00 AM - 2:00 PM</li>
        </ul>
      </div>
    </div>
  );
};

export default About;