const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

// Paths relative to this script's directory (scripts/resume/)
const templatePath = path.resolve(__dirname, 'resume-template.html');
const tempHtmlPath = path.resolve(__dirname, 'temp-resume.html');
const pdfDestPath = path.resolve(__dirname, '../../src/assets/resume.pdf');
const imageAbsPath = path.resolve(__dirname, '../../src/assets/images/me2.png');

// Step 1: Preprocess HTML to use absolute file:/// path for the profile image
try {
  let htmlContent = fs.readFileSync(templatePath, 'utf8');
  
  // Format the image path as a file URL
  const imgUrl = 'file:///' + imageAbsPath.replace(/\\/g, '/');
  console.log(`Replacing profile image path with: ${imgUrl}`);
  
  htmlContent = htmlContent.replace('../../src/assets/images/me2.png', imgUrl);
  
  fs.writeFileSync(tempHtmlPath, htmlContent, 'utf8');
  console.log(`Created preprocessed temporary HTML at: ${tempHtmlPath}`);
} catch (err) {
  console.error("Failed to preprocess HTML template:", err);
  process.exit(1);
}

// Ensure destination directory exists
const destDir = path.dirname(pdfDestPath);
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Select executable
let executable = fs.existsSync(chromePath) ? chromePath : (fs.existsSync(edgePath) ? edgePath : null);

if (!executable) {
  console.error("Neither Google Chrome nor Microsoft Edge was found on standard paths.");
  // Clean up temp file
  if (fs.existsSync(tempHtmlPath)) fs.unlinkSync(tempHtmlPath);
  process.exit(1);
}

const args = [
  '--headless',
  '--disable-gpu',
  '--no-sandbox',
  `--print-to-pdf=${pdfDestPath}`,
  '--no-pdf-header-footer',
  tempHtmlPath
];

console.log(`Using executable: ${executable}`);
console.log(`Printing ${tempHtmlPath} to ${pdfDestPath}...`);

execFile(executable, args, (error, stdout, stderr) => {
  // Clean up temporary HTML file
  try {
    if (fs.existsSync(tempHtmlPath)) {
      fs.unlinkSync(tempHtmlPath);
      console.log("Cleaned up temporary HTML file.");
    }
  } catch (cleanupErr) {
    console.error("Failed to clean up temporary file:", cleanupErr);
  }

  if (error) {
    console.error("Failed to generate PDF:", error);
    process.exit(1);
  }
  
  console.log(`PDF generated successfully at: ${pdfDestPath}`);
});
