<?php

// Submit Data to mySQL database
// Josh de Leeuw

// Edit this line to include your database connection script if you have one.
// If the include or the old ext-mysql API isn't available, we'll fall back
// to saving incoming trial rows to a local JSONL file in the `data/` folder.
$include_path = __DIR__ . '/../../database_connect.php';
$db_available = false;
if (file_exists($include_path)) {
    @include $include_path;
    // legacy environments used ext-mysql; check if those functions exist
    if (function_exists('mysql_real_escape_string')) {
        $db_available = true;
    }
}

// You should not need to edit below this line

function mysql_insert($table, $inserts) {
    $values = array_map('mysql_real_escape_string', array_values($inserts));
    $keys = array_keys($inserts);

    return mysql_query('INSERT INTO `'.$table.'` (`'.implode('`,`', $keys).'`) VALUES (\''.implode('\',\'', $values).'\')');
}

// get the table name
// requested table name (used for DB table or filename prefix for fallback)
$tab = isset($_POST['table']) ? $_POST['table'] : 'savedata';

// decode the data object from json as associative arrays
$trials = isset($_POST['json']) ? json_decode($_POST['json'], true) : null;

// get the optional data (decode as associative array)
$opt_data = isset($_POST['opt_data']) ? json_decode($_POST['opt_data'], true) : null;
$opt_data_names = is_array($opt_data) ? array_keys($opt_data) : array();

// Basic validation
if (!is_array($trials)) {
    // helpful debug output when decode fails
    error_log("savedata.php: failed to decode 'json' POST field");
    var_dump($trials);
    die('Error: invalid or missing json payload');
}

// If the legacy DB include or mysql API isn't present, write to a local file
if (!$db_available) {
    $outdir = __DIR__ . '/data';
    if (!is_dir($outdir)) {
        @mkdir($outdir, 0755, true);
    }
    $fname = $outdir . '/' . preg_replace('/[^a-zA-Z0-9_\-]/', '_', $tab) . '_' . date('Ymd') . '.jsonl';
    $handle = fopen($fname, 'a');
    if (!$handle) {
        http_response_code(500);
        die('Error: cannot open local save file');
    }

    // Append each trial as a JSON object on its own line
    foreach ($trials as $t) {
        $to_insert = (array)$t;
        foreach ($opt_data_names as $name) {
            $to_insert[$name] = isset($opt_data[$name]) ? $opt_data[$name] : null;
        }
        $to_insert['_received_at'] = date('c');
        fwrite($handle, json_encode($to_insert) . PHP_EOL);
    }
    fclose($handle);
    // Return a simple success message so the caller sees 200
    print "saved locally to " . basename($fname);
    exit;
}

// If we reach here, the legacy DB include and mysql API were available
// and we can continue to insert into the DB using the existing helper.

var_dump($trials);

// for each element in the trials array, insert the row into the mysql table
for ($i = 0; $i < count($trials); $i++) {
    $to_insert = (array)($trials[$i]);
    // add any optional, static parameters that got passed in (like subject id or condition)
    for ($j = 0; $j < count($opt_data_names); $j++) {
        $to_insert[$opt_data_names[$j]] = $opt_data[$opt_data_names[$j]];
    }
    $result = mysql_insert($tab, $to_insert);
}

// confirm the results
if (!$result) {
    die('Invalid query: ' . mysql_error());
} else {
    print "successful insert!";
}

?>
