<?php
include 'db.php';
$id = $_POST['id'];
$naziv = $_POST['naziv'];
$sql = "UPDATE artikli SET naziv='$naziv' WHERE id=$id";
if ($conn->query($sql)) { echo "Uspješno izmijenjeno"; }
?>