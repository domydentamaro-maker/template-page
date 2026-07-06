<?php
/**
 * ISTRUZIONI PER L'INTEGRAZIONE IN WORDPRESS
 * 
 * 1. Copia i file 'page-visioni.php' e 'page-osservatorio.php' nella cartella principale del tuo tema WordPress (es. wp-content/themes/tuo-tema/).
 * 2. Copia la cartella 'assets' (che contiene wp-app.js e wp-app.css) all'interno della cartella del tuo tema.
 * 3. Copia e incolla il codice qui sotto nel file 'functions.php' del tuo tema.
 * 4. Crea due nuove pagine su WordPress. Nella colonna di destra, seleziona il template "Visioni Immobiliari" per una e "Osservatorio Immobiliare" per l'altra.
 */

function enqueue_react_app_scripts() {
    // Carica gli script e gli stili solo quando l'utente visita una delle due pagine specifiche
    if ( is_page_template( 'page-visioni.php' ) || is_page_template( 'page-osservatorio.php' ) ) {
        
        // CSS generato da React/Tailwind
        wp_enqueue_style(
            'react-app-css',
            get_stylesheet_directory_uri() . '/assets/wp-app.css',
            array(),
            filemtime( get_stylesheet_directory() . '/assets/wp-app.css' )
        );

        // JS generato da React
        wp_enqueue_script(
            'react-app-js',
            get_stylesheet_directory_uri() . '/assets/wp-app.js',
            array(),
            filemtime( get_stylesheet_directory() . '/assets/wp-app.js' ),
            true // Carica nel footer per non bloccare il rendering
        );
    }
}
add_action( 'wp_enqueue_scripts', 'enqueue_react_app_scripts' );
