<?php
header("Content-type: text/css");
//https://faucet.donggiatri.click/css/loader.php?files=placeholder
extract($_REQUEST);

$files = explode(",", isset($files)?$files:"");

$str ="";
foreach ($files as $key => $f) {
	$f = __DIR__."/{$f}.css";
	if(file_exists($f)){
		$str.=file_get_contents($f)."\n";
	}
}
echo $str;