import { TextEffects } from "./text-effects";
import Image from "next/image";
import { amenities, photos } from "@/content/site";
import { Reveal, RevealItem } from "./reveal";
import styles from "./structure.module.css";

export function Structure() {
  const floorPhotos = [photos.upperFloor, photos.lowerFloor];
  return (
    <TextEffects>
    <section id="estrutura" className={`section ${styles.section}`} aria-labelledby="estrutura-title">
      <div className={`wrap ${styles.grid}`}>
        <Reveal className={styles.media}>
          {/* A foto larga do andar de cima ocupa a linha inteira; as duas verticais ficam abaixo. */}
          <RevealItem scale as="figure" className={`${styles.figure} ${styles.wide}`}>
            <div className={`${styles.frame} ${styles.frameWide}`}>
              <Image
                className="photo"
                src={photos.upperFloorWide.src}
                width={photos.upperFloorWide.width}
                height={photos.upperFloorWide.height}
                alt={photos.upperFloorWide.alt}
                sizes="(min-width: 1024px) 50vw, 94vw"
              />
            </div>
            <figcaption className="visually-hidden">{photos.upperFloorWide.caption}</figcaption>
          </RevealItem>
          {floorPhotos.map((photo) => (
            <RevealItem scale as="figure" className={styles.figure} key={photo.src}>
              <div className={styles.frame}>
                <Image
                  className="photo"
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  sizes="(min-width: 1024px) 25vw, 46vw"
                />
              </div>
              <figcaption className="visually-hidden">{photo.caption}</figcaption>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className={styles.body}>
          <RevealItem as="h2" className="display h2">
            <span id="estrutura-title">Dois andares de treino</span>
          </RevealItem>
          <RevealItem as="p" className={styles.intro}>
            A unidade Zona Sul foi montada para musculação: piso de treino em dois andares, ar
            climatizado e equipamentos importados.
          </RevealItem>
          <ul className={styles.points}>
            {amenities.map((a, i) => (
              <RevealItem as="li" key={a.title} className={styles.point}>
                <h3 className={styles.pointTitle}>
                  <span className={`bullet ${styles[`c${i % 3}`]}`} aria-hidden="true" />
                  {a.title}
                </h3>
                <p className="soft">{a.text}</p>
              </RevealItem>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
    </TextEffects>
  );
}

