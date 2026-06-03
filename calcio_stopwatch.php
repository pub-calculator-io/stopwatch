<?php
/*
Plugin Name: Stopwatch by Calculator.iO
Plugin URI: https://www.calculator.io/stopwatch/
Description: Track time accurately with our free online stopwatch. Perfect for sports, workouts, cooking, and productivity. Start, stop, and record lap times with ease!
Version: 1.0.0
Author: www.calculator.io / Stopwatch
Author URI: https://www.calculator.io/
License: GPLv2 or later
Text Domain: calcio_stopwatch
*/

if (!defined('ABSPATH')) exit;

if (!function_exists('add_shortcode')) return "No direct call for Stopwatch by www.calculator.io";

function calcio_stopwatch_shortcode(){
    $page = 'index.html';
    return '<h2><img src="' . esc_url(plugins_url('assets/images/icon-48.png', __FILE__ )) . '" width="48" height="48">Stopwatch</h2><div><iframe style="background:transparent; overflow: scroll" src="' . esc_url(plugins_url($page, __FILE__ )) . '" width="100%" frameBorder="0" allowtransparency="true" onload="this.style.height = this.contentWindow.document.documentElement.scrollHeight + \'px\';" id="calcio_stopwatch_iframe"></iframe></div>';
}


add_shortcode( 'calcio_stopwatch', 'calcio_stopwatch_shortcode' );