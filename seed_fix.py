import paramiko, sys

HOST = '77.37.45.161'
PASSWORD = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(HOST, port=22, username='root', password=PASSWORD, timeout=10)

def run(cmd, timeout=30):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode('utf-8', errors='replace').strip()
    err = stderr.read().decode('utf-8', errors='replace').strip()
    return out, err, stdout.channel.recv_exit_status()

# Check where seed files are
print("=== Looking for seed files ===")
out, err, _ = run("docker exec bastin-backend-1 ls -la /app/src/seeds/ 2>/dev/null || echo 'Not in src/seeds'")
print(out[:500])

out, err, _ = run("docker exec bastin-backend-1 ls -la /app/seeds/ 2>/dev/null || echo 'Not in /seeds'")
print(out[:500])

out, err, _ = run("docker exec bastin-backend-1 ls -la /app/prisma/ 2>/dev/null")
print(out[:500])

# Check what's in app/src
out, err, _ = run("docker exec bastin-backend-1 ls -la /app/src/ 2>/dev/null || echo 'no src dir'")
print("src/:")
print(out[:500])

# Check if dist has compiled seed
out, err, _ = run("docker exec bastin-backend-1 ls /app/dist/seeds/ 2>/dev/null || echo 'Not in dist/seeds'")
print("dist/seeds:", out[:200])

out, err, _ = run("docker exec bastin-backend-1 ls /app/dist/src/seeds/ 2>/dev/null || echo 'Not in dist/src/seeds'")
print("dist/src/seeds:", out[:200])

# Check tsconfig in app
out, err, _ = run("docker exec bastin-backend-1 ls /app/tsconfig.json 2>/dev/null || echo 'no tsconfig'")
print("tsconfig:", out[:200])

client.close()
