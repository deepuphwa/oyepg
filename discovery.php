<?php
// Launch-area directory. Coordinates are metro reference points, not property addresses.
function discovery_areas(): array {
    return [
        ['name'=>'Sector 62, Noida','alias'=>'sector 62 metro noida','lat'=>28.6169948,'lng'=>77.3736097,'anchor'=>'Noida Sector 62 metro'],
        ['name'=>'Sector 63, Noida','alias'=>'sector 63 electronic city metro h block noida','lat'=>28.6279412,'lng'=>77.37493,'anchor'=>'Noida Electronic City metro'],
        ['name'=>'Sector 18, Noida','alias'=>'sector 18 metro noida','lat'=>28.5708129,'lng'=>77.3261158,'anchor'=>'Noida Sector 18 metro'],
        ['name'=>'Sector 15, Noida','alias'=>'sector 15 metro noida','lat'=>28.585156,'lng'=>77.31158,'anchor'=>'Noida Sector 15 metro'],
        ['name'=>'Sector 137, Noida','alias'=>'sector 137 metro noida','lat'=>28.510870,'lng'=>77.403453,'anchor'=>'Noida Sector 137 metro'],
        ['name'=>'Greater Noida West','alias'=>'greater noida west noida extension','lat'=>null,'lng'=>null,'anchor'=>null],
    ];
}
function discovery_search(string $query): array {
    $query = strtolower(trim($query));
    $tokens = preg_split('/[^a-z0-9]+/', $query, -1, PREG_SPLIT_NO_EMPTY);
    $tokens = array_values(array_diff($tokens,['pg','pgs','in','near','paying','guest','accommodation','around','the','station']));
    return array_values(array_filter(discovery_areas(), static function($area) use ($tokens) {
        $words = preg_split('/[^a-z0-9]+/',strtolower($area['name'].' '.$area['alias']),-1,PREG_SPLIT_NO_EMPTY);
        foreach($tokens as $token) if (!in_array($token,$words,true)) return false;
        return true;
    }));
}
