import {site} from '../data/site.js';import {services,projects,steps,faq} from '../data/content.js';import {useNavigation} from '../router/navigation.js';
export function Button({to='contacts',children}){const {go}=useNavigation();return <button className="button" onClick={()=>go(to)}>{children} ↗</button>}
export function Header(){const {page,go}=useNavigation();return <header><button className="brand" onClick={()=>go('home')}>ROAST<span> / COFFEE</span></button><nav aria-label="Меню">{site.nav.map(([key,label])=><button key={key} aria-current={page===key?'page':undefined} onClick={()=>go(key)}>{label}</button>)}</nav></header>}
export function Footer(){const {go}=useNavigation();return <footer><b>ROAST / COFFEE</b><span>Учебный проект · 2026</span><button onClick={()=>go('contacts')}>Связаться ↗</button></footer>}
export function Heading({tag,title,text}){return <div className="heading"><small>{tag}</small><h1>{title}</h1>{text&&<p>{text}</p>}</div>}
export function Cards(){return <div className="grid">{services.map(s=><article key={s.id}><small>МЕНЮ / {s.id}</small><h3>{s.title}</h3><p>{s.text}</p><b>{s.price.toLocaleString('ru-RU')} ₽</b></article>)}</div>}
export function Works(){return <div className="grid">{projects.map(p=><article className="work" key={p.title}><img src={import.meta.env.BASE_URL+p.image} alt={'Графическая иллюстрация: '+p.title}/><small>{p.type}</small><h3>{p.title}</h3><p>{p.text}</p></article>)}</div>}
export function Steps(){return <div className="grid four">{steps.map(([n,t,d])=><article key={n}><small>{n}</small><h3>{t}</h3><p>{d}</p></article>)}</div>}
export function FAQ(){return <section><h2>Частые вопросы</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
export function CTA(){return <section className="cta"><h2>Время для хорошего кофе.</h2><Button to="calculator">Рассчитать заказ</Button></section>}
export function Stats(){return <div className="stats"><div><b>3</b> вида кофе</div><div><b>4</b> этапа работы</div><div><b>6</b> основных страниц</div></div>}
