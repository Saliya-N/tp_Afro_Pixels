import { Component } from './Component.js';

export class Header extends Component {
    template() {
        return `
            <header>
                <h1>AFRO PIXEL</h1>
                <h2>LA REFERENCE DE LA VENTE D'IMAGES DE QUALITE</h2>
                <button type="button" id="bp" data-action="panier">
                    <img src="images/cart-logo.png" alt="Panier">
                    <p>${this.props.count}</p>
                </button>
            </header>
        `;
    }

    bindEvents(element) {
        element.addEventListener('click', (event) => {
            const target = event.target.closest('[data-action]');
            if (!target || !element.contains(target)) return;

            if (target.dataset.action === 'panier') this.props.onCartClick();
        });
    }
}