import ExpoModulesCore

/// Exposes `VisionDocumentReader` to JavaScript as `recognize(uri)`.
public class VisionTextRecognitionModule: Module {
    public func definition() -> ModuleDefinition {
        Name("VisionTextRecognition")

        AsyncFunction("recognize", VisionDocumentReader.read)
    }
}
