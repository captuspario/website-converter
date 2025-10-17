<?php
define( 'WP_CACHE', true );
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the web site, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * Localized language
 * * ABSPATH
 *
 * @link https://wordpress.org/support/article/editing-wp-config-php/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'u549396201_RRRvZ' );

/** Database username */
define( 'DB_USER', 'u549396201_2Z7W2' );

/** Database password */
define( 'DB_PASSWORD', 'tVkqOsq0RF' );

/** Database hostname */
define( 'DB_HOST', '127.0.0.1' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',          'A.-y1>T}=5.[k(sk,y4yp=qD?352x[ot2pETkH.#YSh#_0P4[E@$Y^5vb0RK{ize' );
define( 'SECURE_AUTH_KEY',   '{|v ps6lb!TWD#0p5su^)(o{MRfa1:K3epooBB2|c1S:%VBv_/$qv%=|uld#~D-k' );
define( 'LOGGED_IN_KEY',     'iFyLbm5IA7_^c5CA)C-z.j?+vX9ubFH;DFTbHz&_MxxjPO*y4uHJ_u?u*fUWRw0|' );
define( 'NONCE_KEY',         '(:DBj(8eU;tTlqm+o]D;eq<%F;W+amXFy!BunA.}Xa<d]:L=>=x70f*ViEm!@dGv' );
define( 'AUTH_SALT',         '+=EF{@Yf8P:(qi83z.dTwsi[s4C4aK4~ZO,k^a3ny.9Q+ij?XN:;ABPcSZN,oE!G' );
define( 'SECURE_AUTH_SALT',  '%>%3V+u,~^jaaL:1aT.0qzxyPuB+*thY[&h6}mj?,7N!#blBaGAEjOW r/o1/F#<' );
define( 'LOGGED_IN_SALT',    'x7gFqE/)|f2S[j2Tr. &>m=`t45:$TAG|n1NtG:I0hobQNCN;MFI9wmKoUHovaWp' );
define( 'NONCE_SALT',        'mB4QvdaqBb}4~<T+:7HF!s`fV8X)Wa?qy#`1zC=4/%}qo/(9vT?h,>c7(ms[mY)7' );
define( 'WP_CACHE_KEY_SALT', 'CAIQ?,91+,ltJSfGG.@e*l@#gn{ZU}*]kpGBHS&]aVF-++B3-g#BS8fC(LT<&Z@=' );



/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = 'wp_';


/* Add any custom values between this line and the "stop editing" line. */



/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://wordpress.org/support/article/debugging-in-wordpress/
 */
if ( ! defined( 'WP_DEBUG' ) ) {
	define( 'WP_DEBUG', false );
}

define( 'FS_METHOD', 'direct' );
define( 'WP_AUTO_UPDATE_CORE', true);
/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
