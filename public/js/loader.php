<?php
header('Content-Type: application/javascript');
//https://faucet.donggiatri.click/js/loader.php?files=base
extract($_REQUEST);

$files = explode(",", isset($files)?$files:"");

$str ="";
$names = [];
foreach ($files as $key => $f) {
	$f = __DIR__."/{$f}.js";
	if(file_exists($f)){
		$names[] = basename($f)." - ".intval(filesize($f)/4028)."MB";
		$str.=file_get_contents($f)."\n";
	}
}
echo "/* Core File JS\n".implode("\n",$names)."\n*/\n";
echo $str;