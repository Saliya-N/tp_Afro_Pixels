import { Component } from './Component.js';
import { Header } from './Header.js';
import { imageCardList } from './imageCardList.js';
import { Panier } from './Panier.js';

export class App extends Component {
    constructor(props) {
        super(props);
        this.state = { items: {} };   // { [imageId]: quantité }

        // Les enfants sont créés une seule fois
        this.header = new Header({ count: 0, onCartClick: () => this.monPanier.toggle() });
        this.maListe = new imageCardList({
            images: props.images,
            quantities: {},
            onAdd: (id) => this.ajouterAuPanier(id),
            onRemove: (id) => this.retirerDuPanier(id),
        });
        this.monPanier = new Panier({ images: props.images, items: {} });
    }

    ajouterAuPanier(id) {
        this.setState(({ items }) => ({
            items: { ...items, [id]: (items[id] ?? 0) + 1 },
        }));
    }

    retirerDuPanier(id) {
        this.setState(({ items }) => ({
            items: { ...items, [id]: Math.max((items[id] ?? 0) - 1, 0) },
        }));
    }

    template() {
        return `
            <div class="app">
                <div data-slot="header"></div>
                <main data-slot="main"></main>
            </div>
        `;
    }

    mountChildren(element) {
        const { items } = this.state;
        const count = Object.values(items).reduce((somme, qte) => somme + qte, 0);   // calculé, pas stocké

        // Les données descendent par les props
        this.header.props = { ...this.header.props, count };
        this.maListe.props = { ...this.maListe.props, quantities: items };
        this.monPanier.props = { ...this.monPanier.props, items };

        const main = element.querySelector('[data-slot="main"]');
        this.mountChild(this.header, element.querySelector('[data-slot="header"]'));
        this.mountChild(this.maListe, main);
        this.mountChild(this.monPanier, main);
    }
}