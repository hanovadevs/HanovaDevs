import { Link } from 'react-router-dom'
import { company } from '../../data/company.js'
import { engineeringAreas } from '../../data/engineeringAreas.js'
import './HomeShowcases.css'

const products = [
  { id: 'mojym', title: 'Mojym', type: 'Gym management CRM', status: 'Guided walkthrough available',
    description: 'Give gym owners and staff one place to handle memberships, attendance, coaching and fees.',
    path: company.products.mojym.path, cta: 'Discover Mojym',
    image: '/products/mojym/dashboard.webp', width: 1440, height: 754, alt: 'Mojym dashboard showing gym activity and operations' },
  { id: 'stepsy', title: 'Stepsy', type: 'Walking and rewards', status: company.products.stepsy.status,
    description: 'A mobile app concept that connects everyday walking with planned points and partner rewards.',
    path: company.products.stepsy.path, cta: 'Explore the Stepsy story',
    image: '/media/stepsy/walking-640.webp', width: 640, height: 800, alt: 'Stepsy mobile concept showing step tracking' },
  { id: 'omnai', title: 'Omnai Browser', type: 'Desktop browser', status: 'Development preview',
    description: 'A desktop browser that explores how AI assistance can work alongside the page you’re using.',
    path: '/products/omnai', cta: 'Preview Omnai Browser',
    image: '/products/omnai/B1.webp', width: 1919, height: 1126, alt: 'Development preview of the Omnai Browser start page' },
  { id: 'eunoia', title: 'Eunoia', type: 'Personal desktop workspace', status: company.products.eunoia.status,
    description: 'Plan your day, capture notes, journal privately and make time for focused work.',
    path: '/products/eunoia', cta: 'Explore Eunoia',
    image: '/products/eunoia/2.webp', width: 1919, height: 1128, alt: 'Eunoia personal workspace with planning and notes tools' },
]

export function HomeProducts() {
  return <section className="home-showcase home-showcase--products section" id="products-teaser" aria-labelledby="home-products-title">
    <div className="container">
      <div className="home-showcase__head">
        <div><p className="home-showcase__eyebrow">HanovaDevs products</p><h2 id="home-products-title">Software we build<br />for everyday work.</h2></div>
        <div><p>See what’s available today, what you can walk through, and what’s still in development.</p><Link to="/products" className="btn btn-ghost">Browse all products <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="home-product-grid">
        {products.map(product => <article className={`home-product home-product--${product.id}`} key={product.id}>
          <div className="home-product__visual"><img src={product.image} width={product.width} height={product.height} alt={product.alt} loading="lazy" decoding="async" /></div>
          <div className="home-product__body">
            <p className="home-product__type">{product.type}</p>
            <h3>{product.title}</h3><p className="home-product__description">{product.description}</p>
            <div className="home-product__footer">
              <span>{product.status}</span>
              <Link className="home-showcase__link" to={product.path}>{product.cta} <span aria-hidden="true">↗</span></Link>
              {product.id === 'eunoia' && <a className="home-showcase__link home-product__store" href={company.products.eunoia.storeUrl} target="_blank" rel="noopener noreferrer">Microsoft Store <span aria-hidden="true">↗</span></a>}
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

export function HomeTechnology() {
  return <section className="home-showcase home-showcase--tech section" id="home-technology" aria-labelledby="home-tech-title">
    <div className="container home-tech-layout">
      <div className="home-tech-intro">
        <p className="home-showcase__eyebrow">Technology & engineering</p>
        <h2 id="home-tech-title">Tools chosen for the work.</h2>
        <p>Different projects call for different tools. We choose based on the workflow, the systems it needs to connect to, and the team that will maintain it.</p>
        <Link to="/stack" className="btn btn-primary">Explore our engineering approach <span aria-hidden="true">↗</span></Link>
      </div>
      <ul className="home-tech-directory" role="list">
        {engineeringAreas.map(area => <li key={area.category}>
          <p>{area.category}</p><h3>{area.name}</h3><p>{area.description}</p>
        </li>)}
      </ul>
    </div>
  </section>
}
