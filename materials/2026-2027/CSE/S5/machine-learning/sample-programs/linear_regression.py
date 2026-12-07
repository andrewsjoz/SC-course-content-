# Sample Program — Linear Regression via Gradient Descent (demonstration material)
def gradient_descent(x, y, lr=0.01, epochs=1000):
    m, b = 0.0, 0.0
    n = len(x)
    for _ in range(epochs):
        y_pred = [m * xi + b for xi in x]
        dm = (-2 / n) * sum(xi * (yi - ypi) for xi, yi, ypi in zip(x, y, y_pred))
        db = (-2 / n) * sum(yi - ypi for yi, ypi in zip(y, y_pred))
        m -= lr * dm
        b -= lr * db
    return m, b

if __name__ == "__main__":
    x = [1, 2, 3, 4, 5]
    y = [2, 4, 6, 8, 10]
    m, b = gradient_descent(x, y)
    print(f"m={m:.3f}, b={b:.3f}")
