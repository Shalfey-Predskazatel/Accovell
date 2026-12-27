<img src="src-tauri/icons/128x128.png" width="76" alt="Codex Accounts">

# Codex Accounts

[English](README.md) · **Русский** · [Поддержать на Boosty](https://boosty.to/shalfey_predskazatel)

**Локальная панель управления профилями Codex для Windows.** Программа бесплатна для скачивания.  
Автор — **Shalfey Predskazatel**

[Скачать последнюю версию](https://github.com/Shalfey-Predskazatel/Codex-Accounts/releases/latest) · [Исходный код](https://github.com/Shalfey-Predskazatel/Codex-Accounts) · [Примечания к выпуску](RELEASE-NOTES.md) · [Сообщить о проблеме](https://github.com/Shalfey-Predskazatel/Codex-Accounts/issues)

Codex Accounts объединяет выбор профиля Codex, сведения об использовании, общие настройки и локальный маршрут запросов. Вход и данные об использовании берутся из официального Codex CLI, установленного на компьютере.

## Возможности

- Добавление и управление несколькими локальными профилями Codex.
- Просмотр использования и времени сброса, полученных от Codex CLI.
- Ручной выбор профиля или автоматический выбор для будущих запросов после явного ответа Codex об исчерпании квоты. Остановленный запрос не отправляется повторно, а уже начатая цепочка ответов остаётся у исходного профиля.
- Общие настройки модели, рассуждений, подтверждений, песочницы и инструкций.
- Системный трей, интервал обновления, автозапуск, звуки и темы приложения.
- Резервное копирование по выбору пользователя. Экспорт без пароля содержит OAuth-данные открытым текстом: защищайте его и не загружайте в этот репозиторий.

### Что изменилось

- Улучшен поиск Codex CLI из Microsoft Store.
- Автоматический выбор учитывает исчерпание лимита, даже когда профиль остаётся авторизованным.
- На панели видны профиль и время последнего запроса через локальный маршрут за текущий запуск.
- **Glass** — отдельная экспериментальная версия со своим хранилищем профилей, портом и каталогом Codex. Распакуйте её в отдельную папку и войдите в аккаунт заново.

## Скачать

- [Установщик Windows x64](https://github.com/Shalfey-Predskazatel/Codex-Accounts/releases/latest/download/CodexAccounts-r85-Setup-x64.exe)
- [Portable-версия Windows x64](https://github.com/Shalfey-Predskazatel/Codex-Accounts/releases/latest/download/CodexAccounts-Portable-x64.zip)
- [Glass · Windows x64 ZIP](https://github.com/Shalfey-Predskazatel/Codex-Accounts/releases/latest/download/CodexAccounts-Glass-Portable-x64.zip)
- [SHA-256](https://github.com/Shalfey-Predskazatel/Codex-Accounts/releases/latest/download/SHA256SUMS.txt)

Если WebView2 Runtime отсутствует, установщик запускает установочный модуль Microsoft и для этого шага требуется интернет. Portable-папка содержит программу и загрузчик WebView2, но сам WebView2 Runtime должен быть уже установлен в Windows.

## Требования

- Windows 10 или 11, x64.
- Установленный и авторизованный официальный Codex CLI для работы с профилями и данными об использовании.
- Совместимый WebView2 Runtime.

Профили хранятся на компьютере пользователя, а приложение защищает учётные данные средствами Windows DPAPI. Не публикуйте резервные копии профилей, данные приложения и личную конфигурацию Codex.

## Исходный код и сборка

[Codex Accounts](src-tauri/) · [Glass](CodexAccountsGlass/) · [Windows x64](BUILDING.md)

В репозитории есть исходный код приложения и установщика. См. [BUILDING.md](BUILDING.md). Кэши зависимостей из закрытого комплекта передачи не публикуются.

## Лицензия

Оригинальный исходный код Codex Accounts распространяется по [лицензии MIT](LICENSE). Она не распространяется на название продукта, логотипы, иллюстрации и сторонние компоненты. Для зависимостей, шрифтов и ресурсов установщика действуют их собственные условия; см. [уведомление](NOTICE.md) и файлы в `installer/third_party/`.

## Независимый проект

Codex Accounts — независимый проект сообщества, не связанный с OpenAI и не одобренный OpenAI. Названия Codex и OpenAI используются только для обозначения совместимости.
