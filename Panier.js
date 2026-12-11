 import { Component } from './Component.js';
import {lignePanier} from './lignePanier.js'

export class Panier extends Component {
    constructor(props) {
        super(props);
        this.state = { PanierOuvert: false };
        this.lignesPanier = new Map();   // id de l'image → instance de lignePanier
    }

    toggle() {
        this.setState(({ PanierOuvert }) => ({ PanierOuvert: !PanierOuvert }));
    }

    template() {
        const { images, items } = this.props;
        // Le total est calculé à chaque rendu, jamais stocké
        const total = images.reduce((somme, image) => somme + image.prix * (items[image.id] ?? 0), 0);

        return `
            <section id="contenuPanier" class="${this.state.PanierOuvert ? 'cart--open' : ''}">
                <button type="button" id="croix" data-action="croix">X</button>
                <table>
                    <caption>Mon Panier</caption>
                    <thead>
                        <tr>
                            <th></th>
                            <th>Articles</th>
                            <th>Quantite</th>
                            <th>Prix</th>
                        </tr>
                    </thead>
                    <tbody data-slot="lignes"></tbody>
                </table>
                <p>Total : ${total} Fcfa</p>
                <button type="button" id="commande" data-action="commande">COMMANDER</button>
            </section>
        `;
    }

    bindEvents(element) {
        element.addEventListener('click', (event) => {
            const target = event.target.closest('[data-action]');
            if (!target || !element.contains(target)) return;

            switch (target.dataset.action) {
                case 'croix': this.toggle(); break;
            }
        });
    }

    mountChildren(element) {
        const slot = element.querySelector('[data-slot="lignes"]');
        const { images, items } = this.props;
        const presentes = images.filter((image) => (items[image.id] ?? 0) > 0);

        // 1. Démonter les lignes dont la quantité est retombée à 0
        const ids = new Set(presentes.map((image) => image.id));
        for (const [id, ligne] of this.lignesPanier) {
            if (!ids.has(id)) {
                this.unmountChild(ligne);
                this.lignesPanier.delete(id);
            }
        }

        // 2. Réutiliser ou créer les autres
        for (const image of presentes) {
            const props = { image, quantite: items[image.id] };
            let ligne = this.lignesPanier.get(image.id);
            if (ligne) {
                ligne.props = props;
            } else {
                ligne = new lignePanier(props);
                this.lignesPanier.set(image.id, ligne);
            }
            this.mountChild(ligne, slot);
        }
    }
}