import styles from "./page.module.css";

interface Jugador {
  id: number;
  nombre: string;
  altura: string;
  peso: string;
  foto: string;
}

interface Equipo {
  id: number;
  nombre: string;
  plantilla: Jugador[];
}

interface EquiposProps {
  equipos: Equipo[];
}

const Equipos = ({ equipos }: EquiposProps) => (
  <div className={styles.container__list}>
    <h2>Equipos de Fútbol</h2>
    {equipos.map((equipo: Equipo) => (
      <div key={equipo.id}>
        <h3>{equipo.nombre}</h3>
        <ul>
          {equipo.plantilla.map((j: Jugador) => (
            <li key={j.id}>
              <img src={j.foto} alt={`Foto de ${j.nombre}`} className={styles.playerPhoto} />
              <div>
                <strong>{j.nombre}</strong> <br/>
                <span style={{ fontSize: "0.8rem", color: "#888" }}>{j.altura}m · {j.peso}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const equiposData: Equipo[] = [
  {
    id: 1,
    nombre: "Real Madrid",
    plantilla: [
      { id: 1, nombre: "Vinicius Jr.", altura: "1.76", peso: "73Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/245824.png" },
      { id: 2, nombre: "Jude Bellingham", altura: "1.86", peso: "75Kg", foto: "https://stmadridstats2026.blob.core.windows.net/players/267-jude-bellingham.jpg" },
      { id: 3, nombre: "Kilian Mbappé", altura: "1.78", peso: "73Kg", foto: "https://cdn-img.staticzz.com/img/jogadores/new/45/08/394508_kylian_mbappe_20260217195145.png" },
    ],
  },
  {
    id: 2,
    nombre: "Barcelona",
    plantilla: [
      { id: 1, nombre: "Lamine Yamal", altura: "1.80", peso: "67Kg", foto: "https://cdn-img.staticzz.com/img/planteis/new/79/55/8777955_lamine_yamal_20240611061643.jpg" },
      { id: 2, nombre: "Robert Lewandowski", altura: "1.85", peso: "81Kg", foto: "https://cdn-img.staticzz.com/img/jogadores/new/10/23/71023_robert_lewandowski_20260628222322.png" },
      { id: 3, nombre: "Gavi", altura: "1.73", peso: "68Kg", foto: "https://cdn-img.staticzz.com/img/jogadores/new/48/18/844818_pablo_gavi_20260528151500.png" },
    ],
  },
  {
    id: 3,
    nombre: "Liverpool",
    plantilla: [
      { id: 1, nombre: "Alisson Becker", altura: "1.93", peso: "91Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/78830.png" },
      { id: 2, nombre: "Conor Badley", altura: "1.80", peso: "72Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/116535.png" },
      { id: 3, nombre: "Mohamed Salah", altura: "1.75", peso: "71Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/118748.png" },
    ],
  },
  {
    id: 4,
    nombre: "Manchester City",
    plantilla: [
      { id: 1, nombre: "Kevin De Bruyne", altura: "1.81", peso: "70Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/61366.png" },
      { id: 2, nombre: "Erling Haaland", altura: "1.95", peso: "88Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/223094.png" },
      { id: 3, nombre: "Phil Foden", altura: "1.71", peso: "70Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/209244.png" },
    ],
  },
  {
    id: 5,
    nombre: "Chelsea",
    plantilla: [
      { id: 1, nombre: "Liam Delap", altura: "1.86", peso: "78Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/463034.png" },
      { id: 2, nombre: "Jesse Derry", altura: "1.75", peso: "68Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/619734.png" },
      { id: 3, nombre: "Marc Cucurella", altura: "1.73", peso: "68Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/179268.png" },
    ],
  },
  {
    id: 6,
    nombre: "Tottenham Hotspur",
    plantilla: [
      { id: 1, nombre: "Brandon Austin", altura: "1.88", peso: "80Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/214572.png" },
      { id: 2, nombre: "Lucas Bedvall", altura: "1.86", peso: "75Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/570526.png" },
      { id: 3, nombre: "Ben Davies", altura: "1.81", peso: "76Kg", foto: "https://resources.premierleague.com/premierleague25/photos/players/40x40/115556.png" },
    ],
  },
];

export default function Ejemplo2() {
  return (
    <main className={styles.main}>
      <h1>Mi Aplicación de Fútbol</h1>
      <Equipos equipos={equiposData} />
    </main>
  );
}
