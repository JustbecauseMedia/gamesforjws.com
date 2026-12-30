<?php
if(str_starts_with(parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH),'/api/')){require __DIR__.'/../public/api/index.php';return true;}
$path=parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
if(preg_match('~^/(?:jeopardy/(?:automatic|buzzer|tv|host)|get-to-know/(?:join|tv)|what-would-you-say/(?:join|tv|host)|screen)(?:/[A-Za-z0-9-]+)?/?$~D',$path)){
    header('Content-Type: text/html; charset=utf-8');
    readfile(__DIR__.'/../public/index.html');
    return true;
}
return false;

