<?php
include 'db.php';

$sto_id = $_POST['sto_id'];
$artikal_id = $_POST['artikal_id'];

// 1. Prvo upisujemo narudžbu u tabelu 'narudzbe'
$sql_narudzba = "INSERT INTO narudzbe (sto_id, artikal_id) VALUES ('$sto_id', '$artikal_id')";

if ($conn->query($sql_narudzba)) {
    
    // 2. NOVO: Odmah ažuriramo tabelu 'stolovi' da taj sto postane 'zauzet'
    $sql_update_stola = "UPDATE stolovi SET status = 'zauzet' WHERE id = '$sto_id'";
    $conn->query($sql_update_stola);

    echo "Narudžba uspješno poslana! Sto je sada zauzet.";
} else {
    echo "Greška: " . $conn->error;
}
?>