strict_swift = {
  'SWIFT_TREAT_WARNINGS_AS_ERRORS' => 'YES',
  # ExpoModulesCore headers warn; keep warnings-as-errors out of the clang importer.
  'OTHER_SWIFT_FLAGS' => '$(inherited) -Xcc -w'
}

Pod::Spec.new do |s|
  s.name           = 'VisionTextRecognition'
  s.version        = '1.0.0'
  s.summary        = 'On-device text recognition with Apple Vision'
  s.homepage       = 'https://github.com/AntoC-dev/Recipedia'
  s.license        = 'MIT'
  s.author         = { 'Recipedia' => 'contact@recipedia.app' }
  s.platform       = :ios, '26.0'
  s.swift_version  = '6.0'
  s.source         = { git: '' }
  s.frameworks     = 'Vision'

  s.source_files = '*.swift'
  s.pod_target_xcconfig = strict_swift

  s.dependency 'ExpoModulesCore'

  install_modules_dependencies(s)
end
