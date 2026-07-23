l=[1,2,3.6457,"Hi",True]
l.append(3)
print(l)
print(l.index("Hi"))
l.pop
print(l)


s=set()
print(type(s))
s.add(1)
print(s)

d={1:'A',2:'B',3:'C'}
print(d.values())

print(d.keys())

for k,v in d.items():
    print(k,v)

L=[1,2,3,2,1,1,2,4,5]
# freq = {}

# for i in L:
#     if i in freq:
#         freq[i] += 1
#     else:
#         freq[i] = 1

# print(freq)
# another method of frequency

from collections import Counter
freq=Counter(L)
print(freq)

new_l=[0,0,0,0,0,0]
for i in L:
    new_l[i]+= 1
print(new_l)

# print(L.count(1))
S=set(L)
for i in S:
    print(i,L.count(i))

l=[1,2,3]
from itertools  import permutations
p=permutations(l)
for i in p:
    print(i)

# from itertools import combinations
# c = combinations(l, 2)
# print(list(c))
from itertools import combinations
for i in range(1, len(l)+1):
    for j in combinations(l, i):
        print(j)

def function1(salary):
    print(salary)

function1(100000)

class Class1():
    def __init__(self,i):
        self.i= i 
    def function1(self):
        print(self.i)
    def function2(self,j):
        print(j)


obj=Class1(1)
obj.function1()
obj.function2(4)

d = {"name": "pooja",
     "age":39,
     "salary":100000,
    }
import json
res = json.dumps(d)
print(res)
print(type(res))

with open("userbed1.json","r") as file:
    data = json.load(file)
print(data)
print(type(data))