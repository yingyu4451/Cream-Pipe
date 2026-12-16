/**
 * Powłoka: TitleBar.vue / Sidebar.vue / App.vue / EmptyState.vue / PathLink.vue i wspólne komponenty
 */
export default {
  // —— TitleBar：stan działania ——
  '检查配置中': 'Sprawdzanie konfiguracji',
  '预览中': 'Podgląd',
  '上传中': 'Przesyłanie',

  // —— TitleBar：skrypty builda / informacja o nowej wersji ——
  '构建脚本需更新': 'Skrypty builda wymagają aktualizacji',
  'SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。':
    'Skrypty builda w SDK różnią się od wersji dołączonej do narzędzia ({files}). Kliknij, aby je zsynchronizować. Bez tego przełączniki takie jak „wyłącz depot” mogą nie działać podczas przesyłania.',
  '有新版本，点开去设置里更新': 'Dostępna nowa wersja — otwórz Ustawienia, aby zaktualizować',
  'v{version} 可更新': 'Dostępna wersja v{version}',

  // —— TitleBar：przyciski okna ——
  '最小化': 'Minimalizuj',
  '最大化': 'Maksymalizuj',
  '向下还原': 'Przywróć',
  '关闭': 'Zamknij',

  // —— Sidebar：nawigacja ——
  '工作台': 'Obszar roboczy',
  '构建历史': 'Historia buildów',
  '设置': 'Ustawienia',

  // —— Sidebar：nagłówek listy aplikacji / stan pusty ——
  '新建文件夹（把 App 拖进去分类）': 'Nowy folder (przeciągnij aplikacje, aby je pogrupować)',
  '新建文件夹': 'Nowy folder',
  '重新扫描 scripts 目录': 'Skanuj ponownie katalog scripts',
  '新建 App（Demo / 正式版 / 新平台）': 'Nowa aplikacja (demo / wydanie / nowa platforma)',
  '新建 App': 'Nowa aplikacja',
  '文件夹名称': 'Nazwa folderu',
  '创建': 'Utwórz',
  '还没有 App': 'Brak aplikacji',
  '点右上角 + 新建一个，或把游戏文件夹拖进窗口。':
    'Kliknij + w prawym górnym rogu, aby utworzyć aplikację, lub przeciągnij folder gry do okna.',
  '未分类': 'Bez kategorii',
  '拖到这里移出文件夹': 'Upuść tutaj, aby przenieść poza folder',

  // —— Sidebar：wiersz nagłówka folderu / działania ——
  '展开': 'Rozwiń',
  '折叠': 'Zwiń',
  '{action}「{name}」；拖动标题行可排序；把 App 拖到这里分类':
    '{action} „{name}” — przeciągnij wiersz nagłówka, aby zmienić kolejność; upuść tutaj aplikację, aby ją przypisać',
  '取消': 'Anuluj',
  '删除': 'Usuń',
  '删除文件夹（里面的 App 回到未分类，App 本身不受影响）':
    'Usuń folder (aplikacje w nim wrócą do „Bez kategorii”; same aplikacje pozostaną bez zmian)',
  '删除文件夹（会先确认；里面的 App 回到未分类）':
    'Usuń folder (najpierw zostanie wyświetlone potwierdzenie; aplikacje w nim wrócą do „Bez kategorii”)',
  '重命名文件夹': 'Zmień nazwę folderu',
  '调色：颜色与边框亮度': 'Kolor: barwa i intensywność obramowania',

  // —— Sidebar：okno koloru ——
  '色相': 'Barwa',
  '透明度': 'Krycie',
  '透明度（文件夹边框不透明度）': 'Krycie (nieprzezroczystość obramowania folderu)',
  '恢复默认': 'Przywróć domyślne',

  // —— Sidebar：tytuł stanu kondycji ——

  // —— App：błąd uruchamiania / odczytywanie / nakładka przeciągania ——
  '启动失败': 'Nie udało się uruchomić',
  '正在读取 SDK…': 'Odczytywanie SDK…',
  '松手就分析': 'Upuść, aby przeanalizować',
  '文件夹或压缩包': 'Folder lub archiwum',

  // —— PathLink：tytuł linku ścieżki ——
  '在资源管理器里打开：{path}': 'Otwórz w Eksploratorze plików: {path}',
  '路径不存在，点一下试试：{path}': 'Ścieżka nie istnieje — kliknij, aby spróbować mimo to: {path}',

  // —— wersja internetowa (web-api.js) ——
  '选择文件夹路径（输入服务器上的绝对路径）':
    'Ścieżka folderu (wpisz bezwzględną ścieżkę na serwerze)',
  '网页版无法直接打开服务器上的文件路径，请复制路径后手动访问。':
    'Wersja internetowa nie może bezpośrednio otwierać ścieżek plików na serwerze — skopiuj ścieżkę i otwórz ją ręcznie.',
  '网页版无法打开服务器上的浏览器，请手动访问上面的地址。':
    'Wersja internetowa nie może otworzyć przeglądarki na serwerze — otwórz powyższy adres ręcznie.',
  '网页版无法打开服务器上的终端窗口，请使用内置登录控制台。':
    'Wersja internetowa nie może otworzyć okna terminala na serwerze — użyj wbudowanej konsoli logowania.',
  '网页版不支持自动更新，请更新服务器上的程序。':
    'Wersja internetowa nie obsługuje automatycznych aktualizacji — zaktualizuj program na serwerze.',
  '连接服务器失败：{message}': 'Nie udało się połączyć z serwerem: {message}',
  '未授权：请刷新页面重新登录': 'Brak autoryzacji — odśwież stronę i zaloguj się ponownie',
  '请求失败（HTTP {status}）': 'Żądanie nie powiodło się (HTTP {status})',
  '上传压缩包失败：{message}': 'Nie udało się przesłać archiwum: {message}',
  '正在上传压缩包…': 'Przesyłanie archiwum…',
  "选择服务器上的文件夹": "Wybierz folder na serwerze",
  "上一级": "W górę",
  "选择当前文件夹": "Wybierz ten folder",
  "没有子文件夹": "Brak podfolderów",
  "正在上传文件夹…": "Wysyłanie folderu…",
  "上传文件夹失败：{message}": "Nie udało się wysłać folderu: {message}",
  '网页版不支持直接拖入文件夹，请压缩成支持的压缩包后再拖入。':
    'Wersja internetowa nie akceptuje folderów bezpośrednio — najpierw spakuj folder do obsługiwanego archiwum.'
}
