<?php
declare(strict_types=1);
require __DIR__.'/common.php';
require __DIR__.'/automatic.php';
require __DIR__.'/rooms.php';
require __DIR__.'/screens.php';
require __DIR__.'/buzzers.php';
require __DIR__.'/say.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
try {
    $method=$_SERVER['REQUEST_METHOD']??'GET'; if(!in_array($method,['GET','POST'],true))fail('Method not allowed.',405);
    $path=parse_url($_SERVER['REQUEST_URI']??'/',PHP_URL_PATH);$parts=explode('/',trim($path,'/'));
    $kind=$parts[1]??''; $code=strtoupper($parts[2]??'');$action=$parts[3]??'';
    if(count($parts)>4||!in_array($kind,['rooms','screens','buzzers','say','automatic'],true))fail('Not found.',404);
    $data=require __DIR__.'/data.php';
    $token=$_SERVER['HTTP_AUTHORIZATION']??$_SERVER['REDIRECT_HTTP_AUTHORIZATION']??'';
    $token=preg_match('/^Bearer ([a-f0-9-]{36})$/D',$token,$m)?$m[1]:null;
    $body=[];
    if($method==='POST'){
      $origin=$_SERVER['HTTP_ORIGIN']??'';$host=strtolower($_SERVER['HTTP_HOST']??'');
      $scheme=(!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off')?'https':'http';
      // SiteGround TLS may terminate before PHP; only same-host HTTP(S) origins are accepted.
      if($origin!==''&&!in_array(strtolower($origin),['https://'.$host,'http://'.$host],true))fail('Invalid origin.',403);
      $limit=$kind==='screens'?40000:4096;$raw=file_get_contents('php://input',false,null,0,$limit+1);
      if(strlen($raw)>$limit)fail('Request too large.',413);
      $body=json_decode($raw,true);if(!is_array($body))fail('Invalid request.');
    }
    if($kind==='say'&&$code==='PACKS'&&$method==='GET')$result=jsonResult($data['sayPacks']);
    else $result=store($kind,function(array &$rows)use($kind,$method,$code,$action,$token,$body,$data,$parts){
        return match($kind){
          'automatic'=>automatic($rows,$method,$code,$action,$token,$body),
          'rooms'=>rooms($rows,$method,$code,$action,$token,$body,$data['questions']),
          'screens'=>screens($rows,$method,$parts[2]??'',$action,$token,$body),
          'buzzers'=>buzzers($rows,$method,$code,$action,$token,$body,$data['bibleData']),
          'say'=>say($rows,$method,$code,$action,$token,$body,$data['sayPacks'])
        };
    });
    [$status,$value]=$result;$value['serverNow']=ms();http_response_code($status);echo json_encode($value,JSON_THROW_ON_ERROR|JSON_INVALID_UTF8_SUBSTITUTE);
} catch(ApiError $e){http_response_code($e->getCode());echo json_encode(['error'=>$e->getMessage()]);}
catch(Throwable $e){error_log('Games For JWs API: '.$e->getMessage());http_response_code(500);echo '{"error":"Something went wrong. Please try again."}';}

