/**
 * Кеш промисов предзагрузки: повторный адрес не создаёт второй запрос из этого класса.
 * HTTP-кеш браузера при этом остаётся своим.
 */
class ImagePreloader {
  private cache: Map<string, Promise<void>> = new Map();

  /**
   * Предзагружает изображение или возвращает существующий промис
   */
  preload(src: string): Promise<void> {
    if (!src) {
      return Promise.resolve();
    }

    const cached = this.cache.get(src);

    if (cached) {
      return cached;
    }

    const promise = new Promise<void>((resolve, reject) => {
      const img = new Image();

      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Failed to load: ${src}`));
      img.src = src;
    });

    // Отказ не держим в кеше: иначе повтор с тем же адресом сразу падает без новой попытки.
    void promise.catch(() => {
      if (this.cache.get(src) === promise) {
        this.cache.delete(src);
      }
    });

    this.cache.set(src, promise);
    return promise;
  }

  /**
   * Адрес уже есть в кеше промисов, в том числе после успешной загрузки
   */
  isLoading(src: string): boolean {
    return this.cache.has(src);
  }

  clear(): void {
    this.cache.clear();
  }
}

export const imagePreloader = new ImagePreloader();
