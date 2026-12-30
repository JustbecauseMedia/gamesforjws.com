<?php
declare(strict_types=1);
class ApiError extends RuntimeException {}
function fail(string $message, int $status=400): never { throw new ApiError($message,$status); }
function ms(): int { return (int)floor(microtime(true)*1000); }
const BUZZ_LEAD_MS = 3000;
function uuid(): string { $b=random_bytes(16); $b[6]=chr((ord($b[6])&15)|64); $b[8]=chr((ord($b[8])&63)|128); return vsprintf('%s%s-%s-%s-%s-%s%s%s',str_split(bin2hex($b),4)); }
function code(int $n): string { $alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; $s=''; for($i=0;$i<$n;$i++)$s.=$alphabet[random_int(0,strlen($alphabet)-1)]; return $s; }
function strvalmax($v,int $max=500,bool $trim=true): string { if(!is_string($v))return ''; if($trim)$v=trim($v); return function_exists('mb_substr')?mb_substr($v,0,$max,'UTF-8'):substr($v,0,$max); }
function arr($v): array { return is_array($v)?$v:[]; }
function integer($v): ?int { if(is_int($v))return $v; if(is_string($v)&&preg_match('/^-?\d+$/D',$v))return (int)$v; return null; }
function find(array $list, callable $predicate): ?array { foreach($list as $v)if($predicate($v))return $v; return null; }
function idx(array $list, callable $predicate): int { foreach($list as $i=>$v)if($predicate($v))return $i; return -1; }
function values(array $list,callable $predicate): array { return array_values(array_filter($list,$predicate)); }
function has(array $list,$v): bool { return in_array($v,$list,true); }
function ishost(array $g,?string $token): bool { return $token!==null&&hash_equals($g['host'],$token); }
function person(array $list,?string $token): ?array { return $token===null?null:find($list,fn($p)=>($p['token']??null)===$token); }
function clearExpired(array &$rows): void { foreach($rows as $key=>$row)if($row['expires']<=ms())unset($rows[$key]); }
function makeCode(array $rows,int $length=6): string { do{$c=code($length);}while(isset($rows[$c]));return $c; }
function hostCode(array $rows): string { do{$c=code(10);}while(find($rows,fn($r)=>($r['hostCode']??null)===$c));return $c; }
function lookupHost(array $rows,array $body): array { $c=preg_replace('/[^A-Z2-9]/','',strtoupper(strvalmax($body['code']??'',25))); if(!preg_match('/^[A-Z2-9]{10}$/D',$c))fail('Enter the private 10-character host code.');$g=find($rows,fn($r)=>($r['hostCode']??null)===$c);if(!$g)fail('Host code not found or expired.',404);return $g; }
function getRoom(array $rows,string $c): array { if(!preg_match('/^[A-Z2-9]{6}$/D',$c)||!isset($rows[$c]))fail('This game has ended or expired.',404); return $rows[$c]; }
function jsonResult(array $v,int $status=200): array { return [$status,$v]; }
function store(string $kind,callable $run): array {
    // Runtime data must never be served from the public web directory.
    $root=dirname(__DIR__,2).'/.gamesforjws-data';
    if(!is_dir($root)&&!@mkdir($root,0700,true)&&!is_dir($root)) throw new RuntimeException('Cannot create private storage.');
    if(!is_writable($root))throw new RuntimeException('Private storage is not writable.');
    $lock=fopen($root.'/'.$kind.'.lock','c');if(!$lock||!flock($lock,LOCK_EX))throw new RuntimeException('Could not lock game storage.');
    try {
        $file=$root.'/'.$kind.'.json';$rows=is_file($file)?json_decode(file_get_contents($file),true,512,JSON_THROW_ON_ERROR):[];
        if(!is_array($rows))throw new RuntimeException('Invalid game storage.');
        $before=$rows;clearExpired($rows); $result=$run($rows);
        if($before!==$rows){$tmp=tempnam($root,'game-');if(!$tmp)throw new RuntimeException('Cannot create temporary file.');try{if(file_put_contents($tmp,json_encode($rows,JSON_THROW_ON_ERROR|JSON_INVALID_UTF8_SUBSTITUTE))===false||!rename($tmp,$file))throw new RuntimeException('Cannot save game.');}finally{if(is_file($tmp))@unlink($tmp);}}
        return $result;
    } finally {flock($lock,LOCK_UN);fclose($lock);}
}

