const Navbar = () => {
    const navbar = document.createElement('div');

    navbar.className = 'navbar';
    navbar.innerHTML = `
        <div class="user-info-nav">
            <h3>Mehdi kml</h3>
            <div class="user-avatar"></div>
        </div>
    `
    return navbar
}

export default Navbar