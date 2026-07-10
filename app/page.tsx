import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  const examples = [
    { id: 1, title: "Ejemplo 1", desc: "Primer Hola Mundo" },
    { id: 2, title: "Ejemplo 2", desc: "Equipos de Fútbol" },
    { id: 3, title: "Ejemplo 3", desc: "Sumar y Restar" },
    { id: 4, title: "Ejemplo 4", desc: "Tabla de Multiplicar" },
  ];

  return (
    <main className={styles.main}>
      <h1 style={{ textAlign: "center", borderBottom: "none", fontSize: "3rem", color: "black" }}>DPS104G03L - Guía 2</h1>
      
      <div className={styles.homeGrid}>
        {examples.map((ex) => (
          <Link key={ex.id} href={`/ejemplo${ex.id}`} className={styles.card}>
            <h2>{ex.title}</h2>
            <p>{ex.desc}</p>
          </Link>
        ))}
      </div>
      
      <footer style={{ marginTop: "4rem", textAlign: "center", fontSize: "0.85rem",  color: "#5a6a7e" }}>
        Estudiante MF232724
      </footer>
    </main>
  );
}