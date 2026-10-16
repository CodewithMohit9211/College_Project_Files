
def getMatrix(p, r):
    return [[int(input(f"P{i} R{j}: ")) for j in range(r)]
            for i in range(p)]

p = int(input("Processes: "))
r = int(input("Resources: "))

print("Allocation Matrix:")
alloc = getMatrix(p, r)

print("Maximum Matrix:")
maxi = getMatrix(p, r)

print("Available Resources:")
avail = [int(input(f"R{i}: ")) for i in range(r)]

need = [[maxi[i][j] - alloc[i][j] for j in range(r)]
        for i in range(p)]

work = avail[:]
finish = [False] * p
seq = []

while len(seq) < p:
    found = False

    for i in range(p):
        if not finish[i] and all(need[i][j] <= work[j] for j in range(r)):
            work = [work[j] + alloc[i][j] for j in range(r)]
            finish[i] = True
            seq.append(i)
            found = True

    if not found:
        break

if len(seq) == p:
    print("Safe Sequence:", seq)
else:
    print("No Safe Sequence Found")