<?php
// Define the name of the file
$filename = "testfile.txt";

// Attempt to create or open the file for writing
$file = fopen($filename, "w");

// Check if the file was successfully opened/created
if ($file) {
    // The message to write into the file
    $message = "This is a simple test message.";

    // Attempt to write the message to the file
    if (fwrite($file, $message) === false) {
        echo "Error: Could not write to file.";
    } else {
        echo "Success: Wrote to file.";
    }

    // Close the file
    fclose($file);
} else {
    echo "Error: Could not open or create file.";
}
?>
