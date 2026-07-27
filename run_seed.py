import paramiko, sys

HOST = '77.37.45.161'
PASSWORD = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(HOST, port=22, username='root', password=PASSWORD, timeout=10)

def run(cmd, timeout=60):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode('utf-8', errors='replace').strip()
    err = stderr.read().decode('utf-8', errors='replace').strip()
    return out, err, stdout.channel.recv_exit_status()

print("Running compiled seed with node...")
out, err, code = run("docker exec bastin-backend-1 node /app/dist/seeds/seed.js 2>&1", timeout=60)
print(out[-2000:])
if err: print("ERR:", err[-1000:])
print(f"Exit: {code}")

print("\nChecking seed results:")
run("docker exec bastin-backend-1 npx prisma db push 2>&1", timeout=30)

client.close()
