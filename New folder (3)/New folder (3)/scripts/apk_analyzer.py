import argparse
import subprocess
import os
import sys

def run_command(command, description):
    print(f"[*] {description}...")
    try:
        subprocess.run(command, check=True, shell=True)
        print(f"[+] Successfully completed: {description}\n")
    except subprocess.CalledProcessError as e:
        print(f"[-] Error during: {description}")
        print(e)
        sys.exit(1)

def main():
    parser = argparse.ArgumentParser(description="Automate basic Android APK static analysis tasks.")
    parser.add_argument("apk_file", help="Path to the target APK file")
    parser.add_argument("-o", "--output_dir", default="analysis_output", help="Output directory for decompiled files")

    args = parser.parse_args()

    if not os.path.exists(args.apk_file):
        print(f"[-] File not found: {args.apk_file}")
        sys.exit(1)

    apk_name = os.path.splitext(os.path.basename(args.apk_file))[0]
    output_base = os.path.join(args.output_dir, apk_name)
    
    if not os.path.exists(args.output_dir):
        os.makedirs(args.output_dir)

    # 1. Run Apktool
    apktool_out = os.path.join(output_base, "apktool_out")
    run_command(f"apktool d {args.apk_file} -o {apktool_out} -f", "Decompiling with Apktool (Manifest & Resources)")

    # 2. Run JADX
    jadx_out = os.path.join(output_base, "jadx_out")
    run_command(f"jadx -d {jadx_out} {args.apk_file}", "Decompiling with JADX (Java Source Code)")

    print(f"[*] Analysis complete! Results saved in: {output_base}")
    print(f"    - Manifest and resources: {apktool_out}")
    print(f"    - Java source code: {jadx_out}")

if __name__ == "__main__":
    main()
