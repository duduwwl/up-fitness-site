import { TextEffects } from "./text-effects";
import { checkedAt, plans } from "@/content/site";
import { Reveal, RevealItem } from "./reveal";
import styles from "./plans.module.css";

const checkedDate = new Date(`${checkedAt}T12:00:00`).toLocaleDateString("pt-BR");
// Só os planos recorrentes: os que levam ao cadastro oficial da academia.
const recurringPlans = plans.filter((plan) => plan.signupUrl);

function CheckIcon() {
  return (
    <svg className={styles.check} viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10 4 4 8-9" />
    </svg>
  );
}

export function Plans() {
  return (
    <TextEffects>
      <section id="planos" className={`section on-light ${styles.section}`} aria-labelledby="planos-title">
        <div className="wrap">
          <Reveal className={styles.intro}>
            <RevealItem as="p" className={styles.eyebrow}>Planos UP Fitness</RevealItem>
            <RevealItem as="h2" className={`display h2 ${styles.heading}`}>
              <span id="planos-title">Um plano para cada rotina</span>
            </RevealItem>
            <RevealItem as="p" className={styles.lede}>
              Horário livre em todos eles: quanto mais longo o plano, menor a mensalidade.
            </RevealItem>
          </Reveal>

          <ol className={styles.tiles}>
            {recurringPlans.map((plan, index) => (
              <RevealItem
                scale
                as="li"
                key={plan.name}
                className={`${styles.tile} ${index === recurringPlans.length - 1 ? styles.best : ""}`}
              >
                <div className={styles.tileBody}>
                  <div className={styles.cardHead}>
                    <h3 className={styles.name}>Plano {plan.name}</h3>
                    {plan.badge && <span className={styles.badge}>{plan.badge}</span>}
                  </div>
                  <div className={styles.price}>
                    <span className={styles.currency}>R$</span>
                    <strong>{plan.price}</strong>
                    <span className={styles.perMonth}>/mês</span>
                  </div>
                  <p className={styles.schedule}>{plan.schedule}</p>

                  <a
                    className={styles.cta}
                    data-ui
                    href={plan.signupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Escolher plano {plan.name}
                    <span className="visually-hidden"> (cadastro da academia, abre em nova aba)</span>
                  </a>

                  <p className={styles.includes}>Inclui</p>
                  <ul className={styles.features}>
                    {plan.features.map((feature) => (
                      <li key={feature}><CheckIcon /><span>{feature}</span></li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </ol>

          <p className={`small soft ${styles.note}`}>
            Valores consultados em {checkedDate}. Adesão, fidelidade e reajustes devem ser
            confirmados na assinatura. A unidade também aceita Gympass e TotalPass.
          </p>
        </div>
      </section>
    </TextEffects>
  );
}
