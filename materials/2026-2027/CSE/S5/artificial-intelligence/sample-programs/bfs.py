# Sample Program — Breadth-First Search (demonstration material)
from collections import deque

def bfs(graph, start):
    visited = {start}
    order = []
    queue = deque([start])
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order

if __name__ == "__main__":
    sample_graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
    print(bfs(sample_graph, "A"))
