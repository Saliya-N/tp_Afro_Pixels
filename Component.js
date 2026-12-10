export class Component {
    #children = new Set();     // Collection Pour monter les enfants
    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.element = null;
    }

    // A redefinir dans les sous classes
    template() {
        throw new Error(`${this.constructor.name} doit définir template()`);
    }

    // Attache les écouteurs sur l'élément racine. 
    bindEvents(element) {}

    // Insertion des sous-composants dans l'élément racine.
    mountChildren(element) {}                           

    // ---------- Mécanique commune aux sous classes (ne pas redéfinir)--------- 
    render() {
        const wrapper = document.createElement('template');
        wrapper.innerHTML = this.template().trim();
        if (wrapper.content.childElementCount !== 1) {
            throw new Error(`${this.constructor.name} : template() doit avoir un seul élément racine`);
        }
        const element = wrapper.content.firstElementChild;
        this.bindEvents(element);
        this.mountChildren(element);                        // v2
        this.element = element;
        return element;
    }

    mount(container) {
        container.appendChild(this.render());
    }

    update() {
        if (!this.element) return;
        const oldElement = this.element;
        oldElement.replaceWith(this.render());
    }

    setState(partial) {
        const changes = typeof partial === 'function' ? partial(this.state) : partial;
        this.state = { ...this.state, ...changes };
        this.update();
    }

    // ---------------------- Version 2 ----------------------
    // Monte un enfant dans un conteneur (et le suit pour le démontage). 
    mountChild(child, container) {                        
        this.#children.add(child);
        child.mount(container);
    }

    // Retire définitivement un enfant. 
    unmountChild(child) {                                 
        this.#children.delete(child);
        child.unmount();
    }

    // Retirer le composant (et ses enfants) de la page. 
    unmount() {                                           
        this.#children.forEach((child) => child.unmount());
        this.#children.clear();
        this.element?.remove();
        this.element = null;
    }
}