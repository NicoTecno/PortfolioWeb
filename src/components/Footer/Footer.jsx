export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-text">
          Diseñado y desarrollado por{" "}
          <span>Nicolás Domínguez</span> — {new Date().getFullYear()}
        </div>
        <div className="footer-text">
          <span>React</span> + <span>Vite</span> + <span>CSS</span>
        </div>
      </div>
    </footer>
  );
}
