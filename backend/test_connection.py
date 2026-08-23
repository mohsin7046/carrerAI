import psycopg2
import sys
import socket

print("Exhaustive Supabase Pooler Region Scan...")

project_ref = "cfbzquxkqoakimanailz"
db_user = f"postgres.{project_ref}"
db_pass = "mohmmad@123"

# List of all Supabase regions
regions = [
    "ap-south-1",     # Mumbai
    "ap-southeast-1", # Singapore
    "ap-southeast-2", # Sydney
    "ap-northeast-1", # Tokyo
    "ap-northeast-2", # Seoul
    "ap-northeast-3", # Osaka
    "us-east-1",      # N. Virginia
    "us-east-2",      # Ohio
    "us-west-1",      # N. California
    "us-west-2",      # Oregon
    "eu-west-1",      # Ireland
    "eu-west-2",      # London
    "eu-west-3",      # Paris
    "eu-north-1",     # Stockholm
    "eu-central-1",    # Frankfurt
    "sa-east-1",      # São Paulo
    "ca-central-1"    # Canada
]

success_host = None

for region in regions:
    for prefix in ["aws-0", "aws-1"]:
        host = f"{prefix}-{region}.pooler.supabase.com"
        
        # Quick DNS check to see if host exists
        try:
            socket.gethostbyname(host)
        except socket.gaierror:
            continue # Host doesn't exist in DNS, skip
            
        print(f"Testing pooler host: {host}...")
        try:
            conn = psycopg2.connect(
                host=host,
                database="postgres",
                user=db_user,
                password=db_pass,
                port="6543",
                connect_timeout=2
            )
            print(f"\nSUCCESS! Connected to pooler host: {host}")
            conn.close()
            success_host = host
            break
        except Exception as e:
            err_str = str(e).strip()
            # If we get "FATAL: password authentication failed", then the host is CORRECT, but password is wrong
            if "password authentication failed" in err_str:
                print(f"-> Host {host} is CORRECT! But password auth failed.")
                success_host = host
                break
            else:
                print(f"-> Failed: {err_str}")
                
    if success_host:
        break

if success_host:
    print(f"\nScan complete. The correct pooler host for your project is: {success_host}")
    sys.exit(0)
else:
    print("\nScan complete. Could not find any active regional pooler host for this project ref.")
    sys.exit(1)
